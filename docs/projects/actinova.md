# ActiNova — Kernel-Level Threat Monitoring Research

## Overview
ActiNova는 Linux 커널 및 시스템 수준의 위협을 더 깊은 관찰 지점에서 분석하기 위한 보안 기술 연구 프로젝트입니다. 초기 BPFdoor 대응 연구를 확장해 eBPF 기반 커널 이벤트 관찰, 하이퍼바이저/VMI 기반 외부 모니터링, 에이전트 상태 감시 및 중앙 분석 구조를 검토했습니다.

**문제의식:** 사용자 영역의 로그와 에이전트만으로는 커널 내부에서 발생하거나 은닉되는 행위를 충분히 관찰하기 어려울 수 있습니다. 관찰 위치와 신뢰 경계를 다층화하는 접근을 연구했습니다.

## My Role
- 문제 정의 및 기술 방향 설정
- Linux 커널 및 eBPF 관찰 방식 조사
- KVM / VMI 기반 외부 모니터링 구조 설계
- 에이전트 상호 상태 감시와 복구 개념 설계
- 테스트 시나리오 및 기술 문서 작성
- PoC 및 GUI 기반 이벤트 표시 자료 구성

## Architecture Concepts
1. Kernel Observation — eBPF / kernel tracepoint 기반 이벤트 관찰
2. External Monitoring — 하이퍼바이저 및 VMI를 통한 Guest OS 외부 관찰
3. Agent Layer — 내부 에이전트 상태 확인 및 보조 복구 개념
4. Telemetry — 이벤트 정규화 및 전달
5. Analysis / Response — 정책 기반 분석과 대응 구조
6. Administration — 상태 및 이벤트 확인을 위한 관리 UI 개념

이 구성은 연구·설계 목표를 포함합니다. 모든 구성 요소가 하나의 완성된 제품으로 구현되었다는 의미는 아닙니다.

## Implemented / Demonstrated Scope
- eBPF 및 커널 이벤트 관찰을 위한 PoC 작업
- KVM/VMI 기반 모니터링 프로토타입 연구
- 이벤트 및 로그를 확인하기 위한 GUI 자료
- BPFdoor 관련 테스트 시나리오와 기술 설계 문서

문서에 기술된 TPM/IMA, 자동 격리, 복구, 랜섬웨어·공급망·APT 대응 기능은 구현 및 검증이 확인되기 전까지 설계 또는 확장 목표로 분류합니다.

## Technical Challenges
- Guest 내부 에이전트와 외부 관찰자의 신뢰 경계
- eBPF 프로그램 및 관련 객체의 행위 관찰
- 커널 버전과 이벤트 훅 차이에 따른 호환성
- 에이전트 장애와 공격자 변조의 구분
- 탐지 이후 대응이 시스템 안정성에 미치는 영향

## Validation and Limitations
기존 저장소에는 테스트 시나리오와 탐지 여부를 정리한 표가 포함되어 있습니다. 재현 가능한 테스트 로그, 환경 정보, 반복 횟수 및 원본 측정 자료가 공개되어 있지 않으므로 일반화된 탐지 정확도나 제품 성능 지표로 해석하지 않습니다.

## Status
연구 및 PoC 결과를 기반으로 정리된 기술 프로젝트입니다. 상용 제품이나 모든 위협에 대한 실시간 차단 솔루션으로 표현하지 않습니다.

## Technologies
Linux, C, eBPF, KVM, VMI, Python/Qt (GUI 자료)

## Related Materials
- [Original BPFdoor design notes](../../bpfdoor/readem.md)
- [Detailed technical design](../../bpfdoor/Detailed%20technical%20design.md)
- [Test scenarios](../../bpfdoor/testcase.md)
