import { Inject, applyDecorators } from '@nestjs/common';
import { filter, isUndefined } from 'lodash';
import { TransactionOptions } from 'sequelize/types/transaction';
import { Transaction as CommonTransaction, Sequelize } from 'sequelize';

export namespace sequelize {
  /**
   * Transaction Decorator to wrap methods in a database transaction.
   * @param options TransactionOptions with custom options like `afterCommit`.
   */
  export const Transaction = (
    options?: TransactionOptions & { afterCommit?: boolean },
  ) => {
    const injectSequelize = Inject(Sequelize); // Injecting Sequelize instance
    !options && (options = {}); // Default options object
    !('afterCommit' in options) && (options.afterCommit = false); // Default `afterCommit` to false

    return applyDecorators((target, _propertyKey, descriptor) => {
      const original = descriptor.value; // Save the original method
      injectSequelize(target, 'sequelize'); // Inject Sequelize into the target class

      if (typeof original === 'function') {
        descriptor.value = async function (this: any, ...args: any[]) {
          let exTransaction;
          if (args[args.length - 1] instanceof CommonTransaction) {
            exTransaction = args[args.length - 1]; // Reuse an existing transaction if passed
            args.splice(args.length - 1, 1);
          }

          const seqInstance = this.sequelize as Sequelize; // Get the injected Sequelize instance
          const transaction = await seqInstance.transaction({
            transaction: exTransaction,
            autocommit: false, // Transaction options
            type: CommonTransaction.TYPES.IMMEDIATE,
            isolationLevel: CommonTransaction.ISOLATION_LEVELS.READ_UNCOMMITTED,
            ...options,
          });

          try {
            // Call the original method and pass the transaction
            const res = await original.apply(this, [
              ...filter(args, (val) => !isUndefined(val)),
              transaction,
            ]);
            options.afterCommit === true && (await transaction.commit()); // Commit transaction after method execution
            return res;
          } catch (err) {
            console.log(err); // Log the error
            await transaction.rollback(); // Rollback the transaction on error
            throw err;
          }
        } as any;
      }
    });
  };

 
}
