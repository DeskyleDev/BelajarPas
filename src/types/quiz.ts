export const styles = ["Visual", "Auditori", "Kinestetik"] as const;
export type LearningStyle = (typeof styles)[number];
export type Option = { style: LearningStyle; text: string };
export type Question = { title: string; options: Option[] };
export type LeadData = { name: string; email: string };
export type TrackingEvent = {
  event: "PageView" | "ViewContent" | "Lead" | "CompleteRegistration";
  time: string;
  payload: { content_name?: string };
  utm: Record<string, string>;
};
