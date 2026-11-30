# Real-Time Sensor Monitoring System

## Overview
센서 데이터를 수집하고 백엔드에서 처리한 뒤 모니터링 화면에 전달하는 시스템 프로젝트입니다. 데이터 수집과 저장, 실시간 화면 갱신이 어떤 경계를 가져야 하는지에 초점을 둡니다.

## Project Focus
- 센서 데이터 수집 및 전달
- 데이터 검증과 표준화
- 관계형 데이터베이스 저장
- 실시간 상태 갱신
- 장애 발생 시 데이터 흐름 추적

## Architecture Outline
```text
Sensor / Data Source
        |
        v
Collection Component
        |
        v
Validation & Normalization
        |
        +------> Persistence (PostgreSQL)
        |
        +------> Real-time Delivery (WebSocket)
                         |
                         v
                  Monitoring UI
```
위 다이어그램은 프로젝트 설명에 기반한 논리적 데이터 흐름이며 실제 배포 토폴로지 전체를 의미하지 않습니다.

## Technology Context
Java, Spring, WebSocket, PostgreSQL

## Engineering Considerations
- 실시간 전송과 DB 저장이 서로의 지연에 과도하게 종속되지 않도록 책임을 분리합니다.
- 입력 데이터의 형식과 유효성을 검증합니다.
- 재연결, 중복 이벤트, 저장 실패, 데이터 순서 문제를 고려합니다.
- 장애 분석에 필요한 이벤트 시각과 처리 결과를 추적할 수 있도록 합니다.

## Evidence & Limitations
전체 소스 코드와 실행 환경을 확인할 수 있는 자료가 충분하지 않습니다. 센서 수, 처리량, 지연 시간, 성능 개선률 등의 수치는 기재하지 않습니다. 실제 구현 상세와 본인의 기여 범위는 코드·화면·실행 자료를 추가 확인한 뒤 보완해야 합니다.
