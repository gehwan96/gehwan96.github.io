---
title: "Kubernetes 전환"
product: "공통 인프라"
order: 3
periods:
  - start: "2025.07"
    end: "2026.06"
result: "5개 상품의 개발 환경과 Email 운영 환경 전환"
points:
  - "내부 구조 설계와 Helm 차트 작성"
  - "Email 트래픽을 나눠 단계적으로 전환하고 기존 VM 반납"
  - "메모리 부족 시 힙 덤프를 자동으로 업로드"
featured:
  order: 4
  tags: ["Email", "SMS", "Push", "카카오톡", "RCS"]
  problem: "VM에서 운영하던 5개 상품을 컨테이너 환경으로 옮겨야 했습니다."
  decision: "Helm 차트로 구성을 맞추고, Email은 트래픽을 나눠 단계적으로 옮겼습니다."
  outcome: "개발 환경 5개 상품과 Email 서비스 환경을 전환하고 기존 VM을 반납했습니다."
---

## 개발 환경 5개 상품

이미지 저장소, CI, Helm 차트, 배포 파이프라인, API Gateway를 상품마다 구성해 개발 환경을 옮겼습니다.

## Email 서비스 환경은 역할별로

운영 중인 Email은 한 번에 옮기지 않고, 역할별로 트래픽을 나눠 단계적으로 옮겼습니다.

- **Callback API:** 발송 결과를 받는 API
- **SMTP Interface:** 메일을 받아들이는 서버
- **Batch Job:** 발송을 처리하는 배치

전환을 마친 뒤 기존 VM을 반납했습니다.

## 컨테이너에 맞춘 구성

- 배치는 StatefulSet으로 구성했습니다.
- 파일 저장소는 NAS 볼륨(PV, PVC)으로 연결했습니다.
- 메모리가 부족해 컨테이너가 내려가도 원인을 볼 수 있게, 힙 덤프를 자동으로 업로드했습니다.
