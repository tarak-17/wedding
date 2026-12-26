const stamp = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '')
const esc = (s) => s.replace(/([\\,;])/g, '\\$1')

export function downloadIcs({ groom, bride, wedding, venue }) {
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invite//EN', 'BEGIN:VEVENT',
    `UID:${stamp(wedding.start)}@wedding-invite`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(wedding.start)}`,
    `DTEND:${stamp(wedding.end)}`,
    `SUMMARY:${esc(`${groom.name} & ${bride.name} — Wedding`)}`,
    `LOCATION:${esc(`${venue.name}, ${venue.address}`)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ]
  const url = URL.createObjectURL(new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'wedding.ics'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}
