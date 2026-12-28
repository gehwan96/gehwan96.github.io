import { type CollectionEntry, getCollection } from "astro:content";
import { products } from "@/data/profile";

export type Career = CollectionEntry<"career">;
export type Period = Career["data"]["periods"][number];

const FIRST_YEAR = 2021;

const now = new Date();
export const years = Array.from(
  { length: now.getFullYear() - FIRST_YEAR + 1 },
  (_, i) => FIRST_YEAR + i
);

const toMonth = (value: string) => {
  const [year, month] = value.split(".").map(Number);
  return (year - FIRST_YEAR) * 12 + month - 1;
};
const thisMonth = (now.getFullYear() - FIRST_YEAR) * 12 + now.getMonth();

/** 전체 연도 축에서 막대의 왼쪽 위치와 너비(%) */
export function barStyle({ start, end }: Period): string {
  const total = years.length * 12;
  const from = toMonth(start);
  const to = (end ? toMonth(end) : thisMonth) + 1;
  return `left:${(from / total) * 100}%;width:${((to - from) / total) * 100}%`;
}

export function periodText(periods: Period[]): string {
  return periods
    .map(({ start, end }) =>
      start === end ? start : `${start} ~ ${end ?? "현재"}`
    )
    .join(", ");
}

export const detailPath = (id: string) => `/career/${id}/`;
export const hasDetail = (career: Career) => Boolean(career.body?.trim());

export async function getCareerByProduct() {
  const all = await getCollection("career");
  return products
    .map(product => ({
      product,
      items: all
        .filter(({ data }) => data.product === product)
        .sort((a, b) => a.data.order - b.data.order),
    }))
    .filter(({ items }) => items.length > 0);
}

export async function getFeatured() {
  const all = await getCollection("career", ({ data }) => !!data.featured);
  return all.sort((a, b) => a.data.featured!.order - b.data.featured!.order);
}
