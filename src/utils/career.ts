import { type CollectionEntry, getCollection } from "astro:content";
import { companies, products } from "@/data/profile";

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

/** 가장 최근에 시작한 일이 먼저, 시작한 달이 같으면 늦게 끝난 일이 먼저 */
const latest = ({ data }: Career) =>
  Math.max(
    ...data.periods.map(
      ({ start, end }) => toMonth(start) * 1000 + (end ? toMonth(end) : 999)
    )
  );
const byLatest = (a: Career, b: Career) =>
  latest(b) - latest(a) || a.id.localeCompare(b.id);

function groupByProduct(all: Career[]) {
  return products
    .map(product => ({
      product,
      items: all.filter(({ data }) => data.product === product).sort(byLatest),
    }))
    .filter(({ items }) => items.length > 0)
    .sort((a, b) => byLatest(a.items[0], b.items[0]));
}

/** 회사마다 상품별로 묶습니다. 상품이 하나뿐인 회사는 화면에서 상품 제목을 생략합니다. */
export async function getCareerByCompany() {
  const all = await getCollection("career");
  return companies.map(company => ({
    ...company,
    groups: groupByProduct(
      all.filter(({ data }) => data.company === company.name)
    ),
  }));
}

export async function getProjects() {
  const all = await getCollection("career", ({ data }) => !!data.project);
  return all.sort(byLatest);
}

const caseOrder = ({ data }: Career) => data.caseStudy?.order;

export async function getCases() {
  const all = await getCollection("career", item => !!caseOrder(item));
  return all.sort((a, b) => caseOrder(a)! - caseOrder(b)!);
}

/** 상품 이름 없이 홀로 보일 때 쓰는 제목 */
export const fullTitle = ({ data }: Career) =>
  data.project?.title ?? data.caseStudy?.title ?? data.title;
