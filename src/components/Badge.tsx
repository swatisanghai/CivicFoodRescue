type BadgeStatus = 'available' | 'accepted' | 'picked_up' | 'completed'

type BadgeProps = {
  status: BadgeStatus
}

function Badge({ status }: BadgeProps) {
  const styles: Record<BadgeStatus, string> = {
    available: 'bg-green-100 text-green-800',
    accepted: 'bg-blue-100 text-blue-800',
    picked_up: 'bg-amber-100 text-amber-800',
    completed: 'bg-gray-100 text-gray-700',
  }

  const labels: Record<BadgeStatus, string> = {
    available: 'Available',
    accepted: 'Accepted',
    picked_up: 'Picked Up',
    completed: 'Completed',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

export default Badge