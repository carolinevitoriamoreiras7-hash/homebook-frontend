import { Badge } from './Badge'
const PRIORIDADES = {
    baixa: { label: 'Baixa', tone: 'neutral' },
    media: { label: 'media', tone: 'secondary' },
    alta: { label: 'alta', tone: 'primary' },
    urgente: { label: 'Urgente', tone: 'danger' },
}
function PriorityBadge({prioridade}) {
    const { label, tone } = PRIORIDADES[prioridade] ?? PRIORIDADES.media
    return <Badge tone={tone}>{label}</Badge>
}

export { PriorityBadge }