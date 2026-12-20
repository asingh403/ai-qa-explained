const sensitiveParameter = /^(?:access[-_]?token|refresh[-_]?token|auth[-_]?token|api[-_]?key|x-amz-(?:signature|credential|security-token)|token|password|passwd|secret|credential|signature|jwt|authorization)$/i
const dnsName = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z](?:[a-z0-9-]*[a-z0-9])?$/i
const localSuffix = /\.(localhost|local|internal|test|invalid|example|lan|home|corp)$/i

function isDemoIpv4(host: string) {
  if (!/^\d+\.\d+\.\d+\.\d+$/.test(host)) return false
  const [a, b, c] = host.split('.').map(Number)
  // A presenter on the VPC, VPN or private network can use an EC2 private address.
  return a > 0 && a < 224 && a !== 127 &&
    !(a === 100 && b >= 64 && b <= 127) && !(a === 169 && b === 254) &&
    !(a === 192 && b === 0 && (c === 0 || c === 2)) &&
    !(a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) &&
    !(a === 203 && b === 0 && c === 113)
}

function hasSensitiveParameters(params: URLSearchParams) {
  return [...params.keys()].some(key => sensitiveParameter.test(key))
}

export function parseDemoUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const candidate = value.trim()
  const authority = /^https:\/\/([^/?#]+)/i.exec(candidate)?.[1]
  if (!authority || authority.includes('@') || authority.endsWith(':') || /[\s\\]/u.test(candidate) ||
      [...candidate].some(character => character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127)) return null
  try {
    const url = new URL(candidate)
    const host = url.hostname.toLowerCase().replace(/\.$/, '')
    const publicName = dnsName.test(host) && !localSuffix.test(host)
    if (url.protocol !== 'https:' || url.username || url.password || (!publicName && !isDemoIpv4(host)) ||
        hasSensitiveParameters(url.searchParams) || hasSensitiveParameters(new URLSearchParams(url.hash.slice(1)))) return null
    return url.href
  } catch {
    return null
  }
}

export const demoStorageKey = 'ai-qa-explained.liveDemoUrl'

export function readDemoUrl(): string | null {
  return parseDemoUrl(window.sessionStorage.getItem(demoStorageKey))
}

export function storeDemoUrl(url: string | null) {
  if (url) window.sessionStorage.setItem(demoStorageKey, url)
  else window.sessionStorage.removeItem(demoStorageKey)
}
