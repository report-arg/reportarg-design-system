import type * as React from 'react';

type IconName = 'search' | 'plus' | 'x' | 'check' | 'chevronDown' | 'sun' | 'moon' | 'monitor' | 'info' | 'alert' | 'checkCircle' | 'xCircle' | 'inbox' | 'mapPin' | 'clock' | 'file' | 'home' | 'bell' | 'chart' | 'reset' | 'users';
type EstadoReclamo = 'Pendiente' | 'En revisión' | 'En proceso' | 'Resuelto' | 'Cancelado';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'danger-soft' | 'success'; size?: 'sm' | 'md' | 'lg' | 'icon'; loading?: boolean; loadingText?: string; leftIcon?: IconName; rightIcon?: IconName; fullWidth?: boolean; href?: string }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface InputProps { label?: string; placeholder?: string; helper?: string; error?: string; required?: boolean; disabled?: boolean; defaultValue?: string; leftIcon?: IconName; type?: string; className?: string }
export declare function Input(props: InputProps): React.ReactElement;
export interface SelectProps { label?: string; placeholder?: string; options: { value: string; label: string }[]; defaultValue?: string; defaultOpen?: boolean; className?: string }
export declare function Select(props: SelectProps): React.ReactElement;
export interface BadgeProps { variant?: 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger'; size?: 'sm' | 'md'; dot?: boolean; children?: React.ReactNode }
export declare function Badge(props: BadgeProps): React.ReactElement;
export interface ReclamoStatusBadgeProps { estado: EstadoReclamo; size?: 'sm' | 'md' }
export declare function ReclamoStatusBadge(props: ReclamoStatusBadgeProps): React.ReactElement;
export interface CardProps { title?: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; official?: boolean; interactive?: boolean; href?: string; as?: string; children?: React.ReactNode }
export declare function Card(props: CardProps): React.ReactElement;
export interface KpiCardProps { label: string; value?: React.ReactNode; helper?: React.ReactNode; icon?: IconName; tone?: 'primary' | 'success' | 'warning' | 'danger'; loading?: boolean; selectable?: boolean; selected?: boolean; onSelect?: () => void; href?: string }
export declare function KpiCard(props: KpiCardProps): React.ReactElement;
export interface SkeletonProps { variant?: 'text' | 'circular' | 'rectangular' | 'rounded'; width?: number | string; height?: number | string; className?: string; style?: React.CSSProperties }
export declare function Skeleton(props: SkeletonProps): React.ReactElement;
export interface FetchingContainerProps { isFetching?: boolean; children?: React.ReactNode }
export declare function FetchingContainer(props: FetchingContainerProps): React.ReactElement;
export interface ErrorStateBannerProps { title?: string; message?: React.ReactNode; onRetry?: () => void }
export declare function ErrorStateBanner(props: ErrorStateBannerProps): React.ReactElement;
export interface DataTableColumn<T = any> { header: React.ReactNode; key?: string; render?: (row: T) => React.ReactNode; align?: 'left' | 'right' | 'center' }
export interface DataTableProps<T = any> { columns: DataTableColumn<T>[]; rows?: T[]; caption?: string; loading?: boolean; error?: string; emptyTitle?: string; emptyDescription?: string; mobileCards?: boolean }
export declare function DataTable(props: DataTableProps): React.ReactElement;
export interface FilterBarProps { label?: string; actions?: React.ReactNode; onClear?: false | (() => void); children?: React.ReactNode }
export declare function FilterBar(props: FilterBarProps): React.ReactElement;
export interface AlertProps { tone?: 'info' | 'success' | 'warning' | 'danger'; title?: string; action?: React.ReactNode; children?: React.ReactNode }
export declare function Alert(props: AlertProps): React.ReactElement;
export interface TabsProps { label: string; tabs: { value: string; label: string; count?: number; content?: React.ReactNode }[]; defaultValue?: string }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface EmptyStateProps { title: string; description?: string; icon?: IconName; action?: React.ReactNode }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;
export interface AvatarProps { name: string; src?: string; size?: 'sm' | 'md' | 'lg'; kind?: 'usuario' | 'institucion' }
export declare function Avatar(props: AvatarProps): React.ReactElement;
export interface ModalProps { title: string; description?: React.ReactNode; variant?: 'primary' | 'danger' | 'success' | 'warning'; confirmText?: string; cancelText?: string; loading?: boolean; loadingText?: string; children?: React.ReactNode }
export declare function Modal(props: ModalProps): React.ReactElement;
export interface ThemeToggleProps { defaultValue?: 'light' | 'dark' | 'system' }
export declare function ThemeToggle(props: ThemeToggleProps): React.ReactElement;
export interface PageHeaderProps { title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode }
export declare function PageHeader(props: PageHeaderProps): React.ReactElement;
export interface AppShellProps { navigation: { label: string; icon: IconName; active?: boolean }[]; children?: React.ReactNode }
export declare function AppShell(props: AppShellProps): React.ReactElement;
declare global { interface Window { ReportARG: { Button: typeof Button; Input: typeof Input; Select: typeof Select; Badge: typeof Badge; ReclamoStatusBadge: typeof ReclamoStatusBadge; Card: typeof Card; KpiCard: typeof KpiCard; Skeleton: typeof Skeleton; FetchingContainer: typeof FetchingContainer; ErrorStateBanner: typeof ErrorStateBanner; DataTable: typeof DataTable; FilterBar: typeof FilterBar; Alert: typeof Alert; Tabs: typeof Tabs; EmptyState: typeof EmptyState; Avatar: typeof Avatar; Modal: typeof Modal; ThemeToggle: typeof ThemeToggle; PageHeader: typeof PageHeader; AppShell: typeof AppShell } } }
