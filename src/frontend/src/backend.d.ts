import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface WaitlistEntry {
    name: string;
    createdAt: bigint;
    role: string;
    email: string;
}
export interface backendInterface {
    getAllWaitlistEntries(): Promise<Array<WaitlistEntry>>;
    getWaitlistCount(): Promise<bigint>;
    submitWaitlist(name: string, email: string, role: string, createdAt: bigint): Promise<void>;
}
