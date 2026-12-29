export interface ComparisonSample {
  id: 'legacy-ai' | 'ste-dev'
  title: string
  fileName: string
  iconName: 'cancel' | 'check_circle'
  marker: string
  ariaLabel: string
  code: string
  notes: readonly string[]
}

const LEGACY_AI_CODE = `// UI + Fetch acoplados, sem tipagem e sem try/catch
export default function UserDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Alucinação comum: fetch direto no useEffect sem abort ou erro
    fetch('/api/users/billing')
      .then(res => res.json())
      .then(resData => {
        // Exposição direta de campos brutos da tabela
        setData(resData.raw_user_row);
      });
  }, []);

  return (
    <div>
      <h1>{data?.usr_nm_full || 'Carregando...'}</h1>
      <span>Saldo: {data?.acc_bal_cents}</span>
    </div>
  );
}`

const STE_DEV_CODE = `// Clean View • DTO tipado rigidamente • Hook isolado
export function UserDashboardView() {
  const { account, isLoading, error } = useUserBilling();

  if (error) return <ErrorTelemetryNotice error={error} />;
  if (isLoading || !account) return <SkeletonMetricCard />;

  return (
    <MetricCardContainer>
      <TypographyHeadline>{account.customerName}</TypographyHeadline>
      <FormattedBalanceBadge value={account.formattedBalance} />
    </MetricCardContainer>
  );
}`

export const COMPARISON_SAMPLES: readonly ComparisonSample[] = [
  {
    id: 'legacy-ai',
    title: 'Código de IA sem supervisão',
    fileName: 'UserDashboard.tsx',
    iconName: 'cancel',
    marker: '✕',
    ariaLabel: 'Exemplo de código de IA sem supervisão',
    code: LEGACY_AI_CODE,
    notes: [
      'Sem tipagem estrita: uso indiscriminado de any',
      'Lógica de API acoplada no componente de apresentação',
      'Sem tratamento de erro: falha silenciosa em caso de 500',
    ],
  },
  {
    id: 'ste-dev',
    title: 'Código Omni Sistemas',
    fileName: 'UserDashboard.view.tsx',
    iconName: 'check_circle',
    marker: '✓',
    ariaLabel: 'Exemplo de código Omni Sistemas',
    code: STE_DEV_CODE,
    notes: [
      'Hook isolado reutilizável com proteção de ciclo de vida',
      'Tipagem forte com contratos e DTOs imutáveis',
      'Manutenibilidade garantida: UI sob 40 linhas legíveis',
    ],
  },
]
