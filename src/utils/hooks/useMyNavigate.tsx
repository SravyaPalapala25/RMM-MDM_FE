/* eslint-disable react-hooks/exhaustive-deps */
import { getMatchedBase } from '@/router/router-helper'
import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import { isInHostApp } from '../functions'

const useMyNavigate = () => {
  const isHost = isInHostApp()
  const navigate = useNavigate()
  const matchedBase = getMatchedBase()

  const push = useCallback(
    (
      to:
        | string
        | {
            pathname: string
            query?: Record<string, string | undefined | null>
            hash?: string
          },
      state?: unknown,
      options?: {
        shallow?: boolean
        scroll?: boolean
      },
    ) => {
      if (typeof to === 'string') {
        navigate(isHost ? '/' + matchedBase + to : to, { state })
      } else {
        if (to?.pathname?.includes(matchedBase ?? '')) {
          to.pathname = to.pathname.replace(matchedBase + '/', '')
        }

        // Handle query parameters
        const params = new URLSearchParams(location.search)
        if (to.query) {
          Object.entries(to.query).forEach(([key, value]) => {
            if (value === undefined || value === null) {
              params.delete(key) // Remove query param if value is null/undefined
            } else {
              params.set(key, value) // Update query param
            }
          })
        }

        const newUrl = `${isHost ? '/' + matchedBase : ''}${
          to.pathname
        }?${params.toString()}${to.hash ? `#${to.hash}` : ''}`

        // Handle "shallow" option (prevent re-render if only query params change)
        if (
          options?.shallow &&
          newUrl === location.pathname + location.search + location.hash
        ) {
          return // Prevent navigation if URL is the same
        }

        navigate(newUrl, {
          state,
          replace: options?.shallow || false, // Mimics shallow routing behavior
        })

        // Handle "scroll" option (prevent scroll reset)
        if (options?.scroll === false) {
          setTimeout(() => {
            window.scrollTo({
              top: window.scrollY,
              behavior: 'instant',
            })
          }, 0)
        }
      }
    },
    [isHost],
  )

  const pushOut = useCallback(
    (
      to:
        | string
        | {
            pathname: string
            query?: Record<string, string | undefined | null>
            hash?: string
          },
      state?: unknown,
      options?: {
        shallow?: boolean
        scroll?: boolean
      },
    ) => {
      if (typeof to === 'string') {
        navigate(to, { state })
      } else {
        // Handle query parameters
        const params = new URLSearchParams(location.search)
        if (to.query) {
          Object.entries(to.query).forEach(([key, value]) => {
            if (value === undefined || value === null) {
              params.delete(key) // Remove query param if value is null/undefined
            } else {
              params.set(key, value) // Update query param
            }
          })
        }

        const newUrl = `${
          to.pathname
        }?${params.toString()}${to.hash ? `#${to.hash}` : ''}`

        // Handle "shallow" option (prevent re-render if only query params change)
        if (
          options?.shallow &&
          newUrl === location.pathname + location.search + location.hash
        ) {
          return // Prevent navigation if URL is the same
        }

        navigate(newUrl, {
          state,
          replace: options?.shallow || false, // Mimics shallow routing behavior
        })

        // Handle "scroll" option (prevent scroll reset)
        if (options?.scroll === false) {
          setTimeout(() => {
            window.scrollTo({
              top: window.scrollY,
              behavior: 'instant',
            })
          }, 0)
        }
      }
    },
    [isHost],
  )

  const replace = useCallback(
    (to: string, state?: unknown) =>
      navigate(isHost ? '/' + matchedBase + to : to, {
        replace: true,
        state,
      }),
    [isHost],
  )

  const replaceOut = useCallback(
    (to: string, state?: unknown) => navigate(to, { replace: true, state }),
    [isHost],
  )

  const go = useCallback((delta: number) => navigate(delta), [])

  const back = useCallback(() => navigate(-1), [])

  const forward = useCallback(() => navigate(1), [])

  return {
    back,
    forward,
    go,
    push,
    pushOut,
    replace,
    replaceOut,
  }
}

export default useMyNavigate
