// app.config.ts
import type { ExpoConfig, ConfigContext } from '@expo/config'

export default ({ config }: ConfigContext): ExpoConfig => {
  const isDev = process.env.NODE_ENV !== 'production'

  return {
    ...config,
    name: 'Mood Mate',
    slug: 'mood-mate',
    version: '1.0.0',
    owner: 'abasian.arman',

    runtimeVersion: {
      policy: 'appVersion',
    },

    updates: {
      url: 'https://u.expo.dev/d7acbc1f-1e09-479b-80bd-efcc08e9ed74',
    },

    extra: {
      ...config.extra,
      apiUrl: isDev
        ? 'https://mood-mate-native.netlify.app/api/'
        : 'https://mood-mate-native.netlify.app/api/',
      eas: {
        projectId: 'd7acbc1f-1e09-479b-80bd-efcc08e9ed74',
      },
    },
  }
}
