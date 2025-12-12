// app/actions/ensureDevice.ts
"use server"

import { cookies } from "next/headers";
import { v7 as uuid } from 'uuid'

export async function ensureDevice() {
  const MY_PROINDDY_DEVICEID_KEY = 'MyProinddyDeviceID'
  const store = await cookies()
  const existing = store.get(MY_PROINDDY_DEVICEID_KEY)

  if (existing) {
    console.log('ensureDevice.SAME', { deviceId: existing.value })
    return { deviceId: existing.value }
  }

  const deviceId = uuid()
  store.set({
    name: MY_PROINDDY_DEVICEID_KEY,
    value: deviceId,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 365, // tempo de vida 1 ano
  })

  console.log('ensureDevice.NEW', { deviceId })

  return {
    deviceId
  }
}

