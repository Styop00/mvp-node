import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './v5/users/users.module';
import { ConfigModule } from '@nestjs/config';
import * as process from 'node:process';
import { User } from './v5/users/users.model';
import { RolesModule } from './v5/roles/roles.module';
import { Role } from './v5/roles/roles.model';
import { UserRoles } from './v5/roles/user-roles.module';
import { AuthModule } from './auth/auth.module';
import { TournamentConfigsModule } from './v5/tournament-configs/tournament-configs.module';
import { VenuesModule } from './v5/venues/venues.module';
import { ClubsModule } from './v5/clubs/clubs.module';
import { SportsModule } from './v5/sports/sports.module';
import { OrganizersModule } from './v5/organizers/organizers.module';
import { SeasonsModule } from './v5/seasons/seasons.module';
import { CourtsModule } from './v5/courts/courts.module';
import { CourtRequirementsModule } from './v5/court-requirements/court-requirements.module';
import { CourtUsageModule } from './v5/courts/court-usage/court-usage.module';
import { SeasonSportModule } from './v5/sports/season-sport/season-sport.module';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { SeasonSport } from './v5/sports/season-sport/season-sport.model';
import { Season } from './v5/seasons/seasons.model';
import { Sport } from './v5/sports/sports.model';
import { IsUniqueConstraint } from 'libs/decorators/is-uniqe-validator-decorator';
import { TeamsModule } from './v5/teams/teams.module';
import { UsersModuleOld } from './old/users/users.module';
import { UserOld } from './old/users/users.model';
import { LeaguesModule } from './v5/leagues/leagues.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { QueueModule } from 'libs/queue/queue.module';
import { TournamentGroupModule } from './v5/tournament-group/tournament-group.module';
import { TournamentStructuresModule } from './v5/tournament-structures/tournament-structures.module';
import { TournamentRegistrationTypesModule } from './v5/tournament-registration-types/tournament-registration-types.module';
import { TournamentTypesModule } from './v5/tournament-types/tournament-types.module';
import { UserSeasonSportsModule } from './v5/user-season-sports/user-season-sports.module';
import { UserSeasonSport } from './v5/user-season-sports/user-season-sports.model';
import { ClubSeasonSport } from './v5/clubs/club_season-sport.model';
import { Club } from './v5/clubs/clubs.model';
import { Team } from './v5/teams/teams.model';
import { TournamentsModule } from './v5/tournaments/tournaments.module';
import { TournamentProgramsModule } from './v5/tournament-programs/tournament-programs.module';
import { RegionsModule } from './v5/regions/regions.module';
import { PoolsModule } from './v5/pools/pools.module';
import { RoundsModule } from './v5/rounds/rounds.module';
import { TeamSeasonSport } from './v5/teams/team-seasonSport.module';
import { TeamTournamentGroup } from './v5/teams/team-tournamentGroup.module';
import { RegistrationModule } from './v5/clubs/registration/registration.module';
import { TournamentGroup } from './v5/tournament-group/tournament-group.model';
import { League } from './v5/leagues/leagues.model';
import { TournamentConfig } from './v5/tournament-configs/tournament-configs.model';
import { Registration } from './v5/clubs/registration/registration.model';
import { Organizer } from './v5/organizers/organizers.model';
import { TeamTournament } from './v5/teams/team-tournament.module';
import { Pool } from './v5/pools/pools.model';
import { Tournament } from './v5/tournaments/tournaments.model';
import { Region } from './v5/regions/regions.model';
import { Round } from './v5/rounds/rounds.model';
import { GamesModule } from './v5/games/games.module';
import { Game } from './v5/games/games.model';
import { ClubVenues } from './v5/clubs/club_venue.model';
import { Venue } from './v5/venues/venues.model';
import { Court } from './v5/courts/courts.model';
import { CourtUsage } from './v5/courts/court-usage/court-usage.model';
import { CourtRequirements } from './v5/court-requirements/court-requirements.model';
import { GameDraftModule } from './v5/game-draft/game-draft.module';
import { GameDraft } from './v5/game-draft/game-draft.model';
import { TournamentProgramItemsModule } from './v5/tournament-program-items/tournament-program-items.module';
import { VenueSeasonSport } from './v5/venues/venue_season-sport.module';
import { TimeSlotsModule } from './v5/time-slots/time-slots.module';
import { TimeSlot } from './v5/time-slots/time-slots.model';
import { CourtPriority } from './v5/courts/court-priority/court-priority.model';
import { ConflictsModule } from './v5/conflicts/conflicts.module';
import { Conflict } from './v5/conflicts/conflicts.model';
import { CoachLicense } from './v5/coach/coach-license/coach-license.model';
import { CoachEducation } from './v5/coach/coach-education/coach-education.model';
import { Coach } from './v5/coach/coach.model';
import { CoachEducationLicenseType } from './v5/coach/coach-education-license-type.model';
import { CoachLicenseType } from './v5/coach/coach-license-type.model';
import { CoachHistory } from './v5/coach/coach-history/coach-history.model';
import { CoachModule } from './v5/coach/coach.module';
import { Person } from './v5/person/person.model';
import { PersonModule } from './v5/person/person.module';
import { Player } from './v5/player/player.model';
import { PlayerModule } from './v5/player/player.module';
import { RefereeModule } from './v5/referee/referee.module';
import { Referee } from './v5/referee/referee.model';
import { PlayerLicense } from './v5/player/player-license/player-license.model';
import { PlayerLicenseModule } from './v5/player/player-license/player-license.module';
import { System } from './v5/system/system.model';
import { SystemModule } from './v5/system/system.module';
import { CoachEducationModule } from './v5/coach/coach-education/coach-education.module';
import { CoachHistoryModule } from './v5/coach/coach-history/coach-history.module';
import { ReservationsModule } from './v5/reservations/reservations.module';
import { ReservationTypesModule } from './v5/reservation-types/reservation-types.module';
import { Reservation } from './v5/reservations/reservations.model';
import { ReservationType } from './v5/reservation-types/reservation-types.model';
import { BlockedPeriodsModule } from './v5/blocked-periods/blocked-periods.module';
import { BlockedPeriod } from './v5/blocked-periods/blocked-periods.model';
import { BlockedPeriodTournamentGroup } from './v5/blocked-periods/blocked-periods-tournament-groups.module';
import { SuggestionsModule } from './v5/suggestions/suggestions.module';
import { Suggestion } from './v5/suggestions/suggestions.model';
import { UtilsModule } from './utils/utils-module';
import { GamePlanModule } from './v5/game-plan/game-plan.module';
import { GamePlan } from './v5/game-plan/game-plan.model';
import { MessagesModule } from './v5/messages/messages.module';
import { Message } from './v5/messages/messages.model';
import { MessageRead } from './v5/messages/message-read.module';
import { MessageAttachment } from './v5/messages/message-attachments.module';
import { GamePenaltiesModule } from './v5/game-penalties/game-penalties.module';
import { GamePenalty } from './v5/game-penalties/game-penalties.model';
import { GameNotesModule } from './v5/game-notes/game-notes.module';
import { GameNote } from './v5/game-notes/game-notes.model';
import { CalendarModule } from './v5/calendar/calendar.module';

const isProduction = process.env.NOD_ENV === 'prod';
@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: path.join(process.cwd(), 'uploads'),
      serveStaticOptions: { index: false },
    }),
    ConfigModule.forRoot({
      envFilePath: '.env',
    }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
      models: [
        User,
        Role,
        UserRoles,
        BlockedPeriodTournamentGroup,
        SeasonSport,
        UserSeasonSport,
        Season,
        Sport,
        TeamSeasonSport,
        TeamTournamentGroup,
        TeamTournament,
        Pool,
        Tournament,
        Region,
        Round,
        ClubSeasonSport,
        TournamentGroup,
        League,
        TournamentConfig,
        Registration,
        Organizer,
        Club,
        Venue,
        Court,
        Team,
        Game,
        CourtUsage,
        CourtRequirements,
        GameDraft,
        ClubVenues,
        VenueSeasonSport,
        TimeSlot,
        CourtPriority,
        Conflict,
        CoachLicense,
        CoachEducation,
        Person,
        Coach,
        CoachEducationLicenseType,
        CoachLicenseType,
        CoachHistory,
        Player,
        Referee,
        PlayerLicense,
        Reservation,
        ReservationType,
        System,
        BlockedPeriod,
        Suggestion,
        GamePlan,
        Message,
        MessageRead,
        MessageAttachment,
        GamePenalty,
        GameNote,
      ],
      autoLoadModels: true,
      dialectOptions: {
        ssl:
          isProduction || process.env.NOD_ENV === 'staging'
            ? {
                rejectUnauthorized: true,
                ca: fs.readFileSync(
                  path.resolve('dist/certs/eu-west-1-bundle_1.pem'),
                ),
              }
            : false,
      },
    }),
    SequelizeModule.forRoot({
      name: 'mysqlConnection',
      dialect: 'mysql',
      host: process.env.MYSQL_DB_HOST,
      port: Number(process.env.MYSQL_DB_PORT),
      username: process.env.MYSQL_DB_USERNAME,
      password: process.env.MYSQL_DB_PASSWORD,
      database: process.env.MYSQL_DB_NAME,
      models: [UserOld], // Your models for the second connection
      synchronize: false,
    }),
    UserSeasonSportsModule,
    UsersModule,
    RolesModule,
    AuthModule,
    VenuesModule,
    ClubsModule,
    SportsModule,
    OrganizersModule,
    SeasonsModule,
    CourtsModule,
    LeaguesModule,
    TournamentConfigsModule,
    CourtRequirementsModule,
    CourtUsageModule,
    SeasonSportModule,
    UsersModuleOld,
    QueueModule,
    TournamentGroupModule,
    TeamTournament,
    TeamsModule,
    TournamentStructuresModule,
    TournamentRegistrationTypesModule,
    TournamentTypesModule,
    TournamentProgramsModule,
    RegionsModule,
    PoolsModule,
    TournamentsModule,
    RoundsModule,
    RegistrationModule,
    GamesModule,
    GameDraftModule,
    TournamentProgramItemsModule,
    TimeSlotsModule,
    ConflictsModule,
    CoachModule,
    PersonModule,
    CoachEducationModule,
    CoachHistoryModule,
    PlayerModule,
    RefereeModule,
    PlayerLicenseModule,
    SystemModule,
    ReservationsModule,
    ReservationTypesModule,
    BlockedPeriodsModule,
    SuggestionsModule,
    GamePlanModule,
    UtilsModule,
    MessagesModule,
    GamePenaltiesModule,
    GameNotesModule,
    CalendarModule,
  ],
  controllers: [],
  providers: [IsUniqueConstraint],
  exports: [],
})
export class AppModule {}
