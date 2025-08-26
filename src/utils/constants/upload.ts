import moment from 'moment'

export const FILE_TYPE = {
  IMAGE: 0,
  PDF: 1,
  WORD: 2,
  EXCEL: 3,
  CSV: 4,
  OTHER: -1,
}

export const UPLOAD_TYPE = {
  PNG_TYPE: 'image/png',
  JPEG_TYPE: 'image/jpeg',
  PDF_TYPE: 'application/pdf',
  JPG_TYPE: 'image/jpg',
  XLSX_TYPE:
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  DOC_TYPE: 'application/msword',
  DOCX_TYPE:
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

export const ATTACHMENT_TYPES = {
  IMAGE: 'image',
  VIDEO: 'video',
  YOUTUBE: 'youtube',
}

const addMonthAndYear = () => {
  const yyMM = moment().format('YY-MM')
  return `${yyMM}/`
}

const checkSubPath = ({ subPath }: { subPath: string }) => {
  if (
    !subPath ||
    typeof subPath !== 'string' ||
    subPath.slice(subPath.length - 1) !== '/'
  ) {
    return false
  }
  return subPath
}

const SUB_FOLDER = {
  HOME_PAGE: {
    SOCIAL: 'social/',
    ANNOUNCEMENTS: 'announcements/',
  },
  EMPLOYEE_PROFILE: {
    IMAGES: 'images/',
    DOCUMENTS: 'documents/',
    payroll: 'payroll/',
  },
  TICKET_MANAGEMENT: {
    NEW: 'new_tickets/',
  },
  ONBOARDING: {
    IMAGES: 'images/',
    DOCUMENTS: 'documents/',
  },
  ASSET_MANAGEMENT: {
    IMAGES: 'images/',
    DOCUMENTS: 'documents/',
  },
}

export { SUB_FOLDER }

export const UPLOAD = {
  PATH: {
    HOME_PAGE: 'homepages/', // Announcements, Social Wall, Gallery, Quick Links, Banner file
    POLICIES: 'policies/', // Policies & Regulations attachment
    FAQ: 'faqs/', // faq attachment
    HELP_CENTER: 'help_centers/', // Help Center attachment
    EMPLOYEE_PROFILE: 'employees/', // Image and documents employee info
    TIMEOFF: 'timeoff/', // timeoff attachment
    CUSTOMER_MANAGEMENT: 'customer_management/', // Documents, Profile Image. in this module
    PROJECT_MANAGEMENT: 'project_management/', // Documents, Profile Image. in this module
    TICKET_MANAGEMENT: 'ticket_management/', // Documents, Profile Image. in this module
    DOCUMENT_MANAGEMENT: 'document_management/',
    COMPANIES_MANAGEMENT: 'companies_management/',
    ASSET_COMPANIES_MANAGEMENT: 'asset_management/',
    OFFBOARDING: 'offboarding/',
  },
  TYPE_FILE: {
    HOME_PAGE: 'HOME_PAGE',
    POLICIES: 'POLICIES',
    FAQ: 'FAQ',
    HELP_CENTER: 'HELP_CENTER',
    EMPLOYEE_PROFILE: 'EMPLOYEE_PROFILE',
    TIMEOFF: 'TIMEOFF',
    CUSTOMER_MANAGEMENT: 'CUSTOMER_MANAGEMENT',
    PROJECT_MANAGEMENT: 'PROJECT_MANAGEMENT',
    TICKET_MANAGEMENT: 'TICKET_MANAGEMENT',
    DOCUMENT_MANAGEMENT: 'DOCUMENT_MANAGEMENT',
    COMPANIES_MANAGEMENT: 'COMPANIES_MANAGEMENT',
    ASSET_COMPANIES_MANAGEMENT: 'ASSET_COMPANIES_MANAGEMENT',
  },
  SUB_PATH: {
    HOME_PAGE({ subPath }: { subPath: string }) {
      let subFolder = subPath
      const yyMM = moment().format('YY-MM')
      if (
        !subFolder ||
        !Object.values(SUB_FOLDER.HOME_PAGE).includes(subFolder)
      ) {
        subFolder = SUB_FOLDER.HOME_PAGE.SOCIAL
      }
      return `${subFolder}${yyMM}/`
    },
    EMPLOYEE_PROFILE({
      file,
      subPath,
      state,
    }: {
      file: File
      subPath: string
      state: any
    }) {
      const userMail = state?.user?.currentUser?.email
      if (!userMail) return false
      let subFolder = subPath
      if (
        !subFolder ||
        !Object.values(SUB_FOLDER.EMPLOYEE_PROFILE).includes(subFolder)
      ) {
        const typeFile = file?.type?.split('/')[0]
        if (typeFile === 'application' || typeFile === 'text')
          subFolder = SUB_FOLDER.EMPLOYEE_PROFILE.DOCUMENTS
        else subFolder = SUB_FOLDER.EMPLOYEE_PROFILE.IMAGES
      }
      return `${userMail}/${subFolder}`
    },
    POLICIES: addMonthAndYear,
    FAQ: addMonthAndYear,
    HELP_CENTER: addMonthAndYear,
    TIMEOFF: addMonthAndYear,
    CUSTOMER_MANAGEMENT: checkSubPath,
    PROJECT_MANAGEMENT: checkSubPath,
    TICKET_MANAGEMENT: checkSubPath,
    DOCUMENT_MANAGEMENT: addMonthAndYear,
    COMPANIES_MANAGEMENT: addMonthAndYear,
    ASSET_COMPANIES_MANAGEMENT: checkSubPath,
  },
  CATEGORY_NAME: {
    URL: 'URL',
    FIREBASE: 'FIREBASE',
  },
}
