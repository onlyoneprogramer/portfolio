# Unity Tower Defense Prototype

## Overview
Unity와 C#을 이용해 타워 디펜스의 기본 게임 루프를 실험한 프로토타입입니다. 적 생성, 이동, 타워의 대상 탐색 및 공격 흐름을 작은 단위의 스크립트로 구성했습니다.

## Code Evidence
공개 저장소에는 다음 스크립트 예제가 포함되어 있습니다.
- `Enemy`: 지정된 목표 위치로 이동하고 도착 시 제거되는 단순 적 객체
- `WaveSpawner`: 정해진 간격으로 적 프리팹을 생성하는 스포너
- `Tower`: 주변 적을 탐색하고 사거리 내 대상에게 공격 이벤트를 전달하는 타워 예제

## Core Loop
```text
Wave Spawner -> Enemy Spawn -> Enemy Movement
             -> Tower Target Search -> Attack / Damage
```

## Engineering Observations
현재 예제 코드는 동작 개념을 보여주는 단순 구현입니다. 적 탐색 시 매 프레임 전체 Enemy 객체를 조회하는 방식은 객체 수가 증가할 경우 비용이 커질 수 있습니다. 실제 게임으로 확장한다면 타깃 탐색 주기 제한, 공간 분할, 오브젝트 풀링, 웨이브 상태 관리, ScriptableObject 기반 밸런스 데이터 등을 검토할 수 있습니다.

## Technologies
Unity, C#

## Evidence & Limitations
공개 저장소의 코드만으로 전체 게임의 출시 상태, 광고 연동, 실제 사용자 수 또는 상용 운영을 확인할 수 없습니다. 확인 가능한 코드 범위에 맞춰 프로토타입으로 소개합니다.
