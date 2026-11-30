import { getCurrentLocale } from '../i18n/routes'

const RESUME_ASSETS = {
  'pt-BR': {
    path: '/Curriculo_Mateus_Bonette_AI_Engineer-PT-BR.pdf',
    filename: 'Curriculo_Mateus_Bonette_AI_Engineer-PT-BR.pdf',
  },
  en: {
    path: '/Resume_Mateus_Bonette_AI_Engineer-EN.pdf',
    filename: 'Resume_Mateus_Bonette_AI_Engineer-EN.pdf',
  },
} as const

const resumeAsset = RESUME_ASSETS[getCurrentLocale()]

export const RESUME_PDF_PATH = resumeAsset.path
export const RESUME_DOWNLOAD_FILENAME = resumeAsset.filename

const profileBuildVersion = import.meta.env.VITE_BUILD_ID ?? '1'
export const PROFILE_IMAGE_PATH = `/images/mateus-bonette-profile.jpg?v=${profileBuildVersion}`
