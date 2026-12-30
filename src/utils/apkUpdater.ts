export interface ApkUpdateInfo {
  hasUpdate: boolean
  latestVersion: string
  downloadUrl: string
  releaseUrl: string
}

const GITHUB_RELEASES_API =
  'https://api.github.com/repos/KomKen48300/ceriaspark-autism-game/releases/latest'

function parseSemver(version: string): [number, number, number] {
  const clean = version.replace(/^v/i, '').trim()
  const parts = clean.split('.').map((n) => parseInt(n.replace(/[^0-9]/g, ''), 10) || 0)
  return [parts[0] || 0, parts[1] || 0, parts[2] || 0]
}

export function isNewerVersion(candidate: string, current: string): boolean {
  const [cMaj, cMin, cPat] = parseSemver(candidate)
  const [curMaj, curMin, curPat] = parseSemver(current)
  if (cMaj !== curMaj) return cMaj > curMaj
  if (cMin !== curMin) return cMin > curMin
  return cPat > curPat
}

export async function checkGitHubApkUpdate(currentVersion: string): Promise<ApkUpdateInfo | null> {
  try {
    const res = await fetch(GITHUB_RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
    })
    if (!res.ok) return null

    const data = (await res.json()) as {
      tag_name?: string
      html_url?: string
      assets?: { name?: string; browser_download_url?: string }[]
    }

    const latestVersion = (data.tag_name || '').replace(/^v/i, '')
    if (!latestVersion) return null

    const apkAsset =
      data.assets?.find((a) => a.name?.toLowerCase().endsWith('.apk')) || data.assets?.[0]
    const downloadUrl = apkAsset?.browser_download_url || data.html_url || ''
    const releaseUrl = data.html_url || ''

    return {
      hasUpdate: isNewerVersion(latestVersion, currentVersion),
      latestVersion,
      downloadUrl,
      releaseUrl,
    }
  } catch {
    return null
  }
}
