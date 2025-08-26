import { PathPattern, useMatch } from 'react-router'
import { isInHostApp } from '../functions'
import { getMatchedBase } from '@/router/router-helper'

const useMyMatch = (path: string | PathPattern<string>) => {
  const matchedBase = getMatchedBase()
  return useMatch(isInHostApp() ? '/' + matchedBase + path : path)
}

export default useMyMatch
