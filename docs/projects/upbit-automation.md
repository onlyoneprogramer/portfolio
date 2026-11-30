# Upbit API Automation Prototype

## Overview
Upbit Open API를 활용해 시세 조회 및 자동화된 거래 흐름을 실험하기 위한 Python 프로젝트 자료입니다.

## Documented Technical Scope
- REST API를 통한 계정 및 시세 관련 요청
- WebSocket 또는 주기적 조회 방식의 데이터 수신 검토
- 조건 기반 매매 로직 구성
- 실행 결과와 거래 내역의 로그 기록 방향

## Architecture Outline
```text
Exchange API -> Market Data Adapter -> Strategy / Rule Evaluation
                                      -> Order Execution Adapter
                                      -> Execution Log & Position View
```
이 구조는 설명을 위한 개념도이며 실제 저장소의 모든 모듈이 완성되어 있다는 의미는 아닙니다.

## Security Considerations
- Access Key와 Secret Key를 소스 코드에 직접 저장하지 않습니다.
- 키는 환경 변수 또는 별도 비밀 관리 수단으로 주입합니다.
- 출금 권한 등 불필요한 권한을 부여하지 않습니다.
- 주문 중복, 네트워크 오류, 타임아웃 및 재시도 정책을 고려합니다.

## Evidence & Limitations
현재 저장소에는 API 호출 예시와 설명 문서가 포함되어 있습니다. 수익률, 자동매매 성과, 장기 운영 안정성 또는 투자 성과를 입증하는 자료는 공개되어 있지 않으므로 관련 수치를 제시하지 않습니다.

## Status
API 연동 및 자동화 개념을 보여주는 개인 프로젝트 자료입니다. 투자 조언이나 수익 보장 시스템이 아닙니다.
