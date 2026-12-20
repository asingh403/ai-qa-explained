import { expect, test } from 'vitest'
import { parseDemoUrl } from '../../src/scenes/demo/demoUrl'

test('P6-T02 accepts HTTPS DNS names and public or private IPv4', () => {
  expect(parseDemoUrl('  https://demo.example.com/walkthrough?q=1  ')).toBe('https://demo.example.com/walkthrough?q=1')
  expect(parseDemoUrl('https://8.8.8.8:8443/demo')).toBe('https://8.8.8.8:8443/demo')
  expect(parseDemoUrl('https://10.22.33.54')).toBe('https://10.22.33.54/')
  expect(parseDemoUrl('https://172.16.1.2:8443/demo')).toBe('https://172.16.1.2:8443/demo')
  expect(parseDemoUrl('https://192.168.1.2/demo')).toBe('https://192.168.1.2/demo')
  for (const value of ['', undefined, 'https://', 'http://demo.example.com', 'javascript:alert(1)', '/relative',
    'https://user:pass@demo.example.com', 'https://localhost', 'https://service.local', 'https://127.0.0.1',
    'https://[::1]', 'https://169.254.169.254', 'http://10.22.33.54', 'https://service', 'https://demo.invalid',
    'https:/demo.example.com', 'https://demo.example.com:70000', 'https://demo.example.com/?api_key=sample',
    'https://demo.example.com/#access_token=sample', 'https://demo.example.com/x y']) {
    expect(parseDemoUrl(value)).toBeNull()
  }
})
