import './globals.css'
import { PlayerProvider } from './PlayerContext'
import PersistentPlayer from './PersistentPlayer'

export const metadata = {
  title: 'G Putnam Music',
  description: 'Stop Renting. Start Commanding.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <PlayerProvider>
          {children}
          <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-t border-amber-500/30 z-50">
            <PersistentPlayer />
          </div>
        </PlayerProvider>
      </body>
    </html>
  )
}
EOFrm app/layout.tsx && cat > app/layout.tsx << 'EOF'
import './globals.css'
import { PlayerProvider } from './PlayerContext'
import PersistentPlayer from './PersistentPlayer'

export const metadata = {
  title: 'G Putnam Music',
  description: 'Stop Renting. Start Commanding.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <PlayerProvider>
          {children}
          <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-t border-amber-500/30 z-50">
            <PersistentPlayer />
          </div>
        </PlayerProvider>
      </body>
    </html>
  )
}
EOFrm app/layout.tsx && cat > app/layout.tsx << 'EOF'
import './globals.css'
import { PlayerProvider } from './PlayerContext'
import PersistentPlayer from './PersistentPlayer'

export const metadata = {
  title: 'G Putnam Music',
  description: 'Stop Renting. Start Commanding.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <PlayerProvider>
          {children}
          <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-t border-amber-500/30 z-50">
            <PersistentPlayer />
          </div>
        </PlayerProvider>
      </body>
    </html>
  )
}
