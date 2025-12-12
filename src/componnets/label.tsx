"use client"
import { ensureDevice } from "@/app/actions/ensureDevice";
import { useEffect, useState } from "react";
import module from "./label.module.css";

export function Label() {
    const [value, setValue] = useState<string>()

    async function load() {
        setValue('Loading...')
        await new Promise(resolver => setTimeout(resolver, 500))
        const { deviceId } = await ensureDevice();
        setValue(deviceId || "")
    }

    useEffect(() => {
        load()
    }, []);

    return (
        <h1 className={module.main}>
            <span className={module.button} onClick={load}>
                DeviceID:
            </span>
            <span className={module.value}>
                {value}
            </span>
        </h1>
    )
}