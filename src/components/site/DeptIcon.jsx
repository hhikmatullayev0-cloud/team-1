import {
  HeartPulse,
  Brain,
  Scissors,
  Baby,
  Sparkles,
  Eye,
  Bone,
  Stethoscope,
} from 'lucide-react'

const icons = {
  cardiologist: HeartPulse,
  neurologist: Brain,
  surgeon: Scissors,
  pediatrician: Baby,
  dermatologist: Sparkles,
  ophthalmologist: Eye,
  orthopedist: Bone,
  therapist: Stethoscope,
}

const DeptIcon = ({ specialty, className = 'size-6' }) => {
  const Icon = icons[specialty] ?? Stethoscope
  return <Icon className={className} />
}

export default DeptIcon
