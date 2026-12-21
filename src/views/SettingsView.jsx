import { Lock, Users, Globe, MapPin, Gauge, Shield, Award, Moon, Bell, RotateCcw } from 'lucide-react'
import ScreenHeader from '../components/ScreenHeader'
import PrivacyPreviewCard from '../components/ui/PrivacyPreviewCard'
import { t } from '../i18n'
import { navigate } from '../router'
import { useAppStore } from '../store/useAppStore'

const VISIBILITY = [
  { id: 'onlyMe', icon: Lock },
  { id: 'friends', icon: Users },
  { id: 'public', icon: Globe },
]

export default function SettingsView() {
  const [state, actions] = useAppStore()
  const { privacy, notifications } = state

  const reset = () => {
    if (!window.confirm(t('settings.resetConfirm'))) return
    actions.resetDemoData()
    navigate('/')
  }

  return (
    <div className="pb-10">
      <ScreenHeader title={t('settings.header')} backTo="/profile" />

      <div className="space-y-3 px-5 pt-2">
        {/* Global Privacy & Sharing (expanded by default) */}
        <Accordion title={t('settings.privacySection')} defaultOpen>
          <p className="text-xs text-base-content/55">{t('settings.privacyHint')}</p>
          <div className="join grid w-full grid-cols-3 rounded-full bg-base-200 p-1">
            {VISIBILITY.map(({ id, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => actions.updatePrivacy({ visibility: id })}
                className={`join-item btn btn-sm min-h-10 gap-1 rounded-full border-0 text-xs transition-all duration-200 ${privacy.visibility === id ? 'btn-primary shadow' : 'btn-ghost text-base-content/70'}`}
              >
                <Icon size={13} /> {t(`settings.visibility.${id}`)}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <ToggleRow icon={MapPin} label={t('settings.showMap')} checked={privacy.showMap} onChange={(showMap) => actions.updatePrivacy({ showMap })} />
            <ToggleRow icon={Gauge} label={t('settings.showPerf')} checked={privacy.showPerf} onChange={(showPerf) => actions.updatePrivacy({ showPerf })} />
            <ToggleRow icon={Shield} label={t('settings.hideEndpoints')} checked={privacy.hideEndpoints} onChange={(hideEndpoints) => actions.updatePrivacy({ hideEndpoints })} />
            <ToggleRow icon={Award} label={t('settings.showBadges')} checked={privacy.showBadges} onChange={(showBadges) => actions.updatePrivacy({ showBadges })} />
          </div>

          <PrivacyPreviewCard privacy={privacy} sampleRun={state.runs[0]} badgeCount={state.earnedBadges.length} />
        </Accordion>

        <Accordion title={t('settings.appearance')}>
          <ToggleRow icon={Moon} label={t('settings.darkMode')} checked={state.theme === 'georun-dark'} onChange={actions.toggleTheme} />
        </Accordion>

        <Accordion title={t('settings.notifications')}>
          <ToggleRow
            icon={Bell}
            label={t('settings.autoReroute')}
            checked={notifications.autoReroute}
            onChange={(autoReroute) => actions.updateNotifications({ autoReroute })}
          />
          <ToggleRow
            icon={Bell}
            label={t('settings.runReminders')}
            checked={notifications.runReminders}
            onChange={(runReminders) => actions.updateNotifications({ runReminders })}
          />
        </Accordion>

        <Accordion title={t('settings.data')}>
          <button className="btn btn-ghost btn-sm min-h-11 gap-1.5 text-base-content/70" onClick={reset}>
            <RotateCcw size={15} /> {t('settings.reset')}
          </button>
        </Accordion>
      </div>
    </div>
  )
}

function Accordion({ title, defaultOpen = false, children }) {
  return (
    <div className="collapse collapse-arrow rounded-2xl border border-base-300/70 bg-base-100 shadow-sm">
      <input type="checkbox" defaultChecked={defaultOpen} />
      <div className="collapse-title min-h-12 text-sm font-bold">{title}</div>
      <div className="collapse-content space-y-2.5">{children}</div>
    </div>
  )
}

function ToggleRow({ icon: Icon, label, checked, onChange }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between rounded-xl bg-base-200/70 px-3">
      <span className="flex items-center gap-2.5 text-sm font-medium">
        <Icon size={16} className="text-base-content/70" /> {label}
      </span>
      <input
        type="checkbox"
        className="toggle toggle-sm toggle-primary"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  )
}
