# JH Engineering Portfolio

개인 기술 포트폴리오 웹사이트입니다. 기존 ActiNova 사이트의 디자인 방향(다크 배경, 블루/시안 포인트, 파티클·시스템 모니터링 분위기)을 참고해 순수 HTML/CSS/JavaScript로 재구성했습니다.

## Local preview

별도 빌드 도구 없이 정적 파일로 실행할 수 있습니다.

```bash
cd website
python -m http.server 8000
```

브라우저에서 `http://localhost:8000`을 엽니다.

## Deploy with Vercel

Vercel 프로젝트 설정에서 **Root Directory**를 `website`로 지정하면 됩니다. Framework Preset은 Other, Build Command와 Output Directory는 비워두거나 기본값을 사용합니다.

## Structure

```
website/
  index.html
  assets/
    css/style.css
    js/main.js
```

## Notes

- 프로젝트의 구현 범위와 검증 수준을 구분해 소개합니다.
- 수치 성과나 운영 환경 정보는 검증 자료가 확보된 경우에만 추가합니다.
- 회사 프로젝트는 비공개 코드, 고객 정보, 내부 시스템 세부사항을 포함하지 않습니다.
- 연락처와 프로젝트 설명은 게시 전 최신 정보로 확인해 주세요.
