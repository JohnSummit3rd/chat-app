export type Room = {
    id: string;
    name: string;
    subject: string;
    privacy: "PUBLIC" | "PRIVATE";
    focusTime: number;
    breakTime: number;
}