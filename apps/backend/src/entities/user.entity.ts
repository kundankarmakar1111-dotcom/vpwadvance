import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { UserProfile } from './user-profile.entity';
import { FinancialGoal } from './financial-goal.entity';
import { PortfolioInvestment } from './portfolio-investment.entity';
import { SIPRecord } from './sip-record.entity';
import { Loan } from './loan.entity';
import { RetirementPlan } from './retirement-plan.entity';
import { CalculationHistory } from './calculation-history.entity';
import { AIRecommendation } from './ai-recommendation.entity';
import { DashboardSnapshot } from './dashboard-snapshot.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude()
  passwordHash: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  avatarUrl: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  lastLogin: Date;

  // Relations
  @OneToOne(() => UserProfile, (profile) => profile.user, { cascade: true })
  profile: UserProfile;

  @OneToMany(() => FinancialGoal, (goal) => goal.user, { cascade: true })
  goals: FinancialGoal[];

  @OneToMany(() => PortfolioInvestment, (investment) => investment.user, {
    cascade: true,
  })
  investments: PortfolioInvestment[];

  @OneToMany(() => SIPRecord, (sip) => sip.user, { cascade: true })
  sips: SIPRecord[];

  @OneToMany(() => Loan, (loan) => loan.user, { cascade: true })
  loans: Loan[];

  @OneToMany(() => RetirementPlan, (plan) => plan.user, { cascade: true })
  retirementPlans: RetirementPlan[];

  @OneToMany(() => CalculationHistory, (calc) => calc.user, {
    cascade: true,
  })
  calculations: CalculationHistory[];

  @OneToMany(() => AIRecommendation, (rec) => rec.user, { cascade: true })
  recommendations: AIRecommendation[];

  @OneToMany(() => DashboardSnapshot, (snapshot) => snapshot.user, {
    cascade: true,
  })
  dashboardSnapshots: DashboardSnapshot[];
}