import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { APP_REMOTE_NAME, SUPPORTED_BASES } from './utils/config/index.ts'

import { getAppByBase } from './apps/index.tsx'
import { getMatchedBase } from './router/router-helper.tsx'
import { isInHostApp } from './utils/functions/index.ts'

const matchedBase = getMatchedBase()
const isHost = isInHostApp()
const basename = isHost ? matchedBase : `${APP_REMOTE_NAME}/${matchedBase}`

createRoot(document.getElementById('skeletonAppRoot')!).render(
  matchedBase ? (
    <BrowserRouter basename={basename}>
      {getAppByBase(matchedBase)}
    </BrowserRouter>
  ) : (
    <div>
      Wrong base name. Try:
      <ul>
        {SUPPORTED_BASES.map((b) => {
          const link = isHost
            ? `${window.location.origin}/${b}`
            : `${window.location.origin}/${APP_REMOTE_NAME}/${b}`
          return (
            <li key={b}>
              <a href={link}>{link}</a>
            </li>
          )
        })}
      </ul>
    </div>
  ),
)
