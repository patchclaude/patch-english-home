# 패치잉글리시 홈페이지

- 고칠 때는 `src/index.html`만 고칩니다(원본 한 장, `#class`처럼 메뉴를 넘기는 방식 그대로).
- 고친 뒤 `node tools/build.mjs`를 돌리면 `index.html`, `class/index.html` 등 메뉴별 페이지와 `sitemap.xml`이 새로 만들어집니다. 만들어진 파일도 같이 커밋합니다.
- 메뉴별 검색 제목·설명은 `tools/build.mjs`의 `P`에 있습니다.
- `google974495a3601020c0.html`과 `naver-site-verification` 태그는 지우지 않습니다.
