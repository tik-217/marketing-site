import { CtaButton } from '../../../features/contact-cta'
import { cta } from '../model/cta'

export function StageCta({ stage, label }) {
  return (
    <CtaButton
      {...cta(`s-bankrotstvo-${stage}`)}
      label={label}
      className="bfl-stage-cta"
      data-dialog-title={label}
      aria-haspopup="dialog"
    />
  )
}
