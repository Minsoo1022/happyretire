# 행복한은퇴학교 홈페이지

설치할 것이 없는 정적 홈페이지입니다. `main`에 올리면 GitHub Actions가 자동으로 만들어 배포합니다.

## 처음 배포하기
1. GitHub에서 공개(Public) 저장소를 만듭니다. 계정 이름이 `happyretire`라면 저장소 이름을 `happyretire.github.io`로 하면 주소가 짧아집니다.
2. 이 폴더의 내용을 `main` 브랜치에 올립니다.
3. 저장소의 Settings > Pages > Source를 **GitHub Actions**로 바꿉니다.
4. Actions 탭에서 배포를 한 번 다시 실행합니다.

## 관리자 화면
주소 끝에 `/admin.html`을 붙이거나, 홈페이지 맨 아래의 "관리자"를 누릅니다. 공지사항, 첫 화면 배너, 멘토, 언론보도, 은퇴정보, 걸어온 길, 기본 정보를 고칠 수 있습니다.

- 컴퓨터나 휴대폰마다 처음 한 번 관리자 키를 등록합니다. 키는 GitHub의 fine-grained personal access token이며, `happyretire` 저장소 하나에 Contents 읽기·쓰기 권한만 줍니다.
- 키는 비밀번호로 암호화되어 그 브라우저에만 저장됩니다. 코드나 저장소, 메신저 대화방에 남기지 않습니다.
- 컴퓨터를 잃어버렸거나 키가 새어 나갔다면 GitHub의 Settings > Developer settings > Personal access tokens에서 키를 지웁니다. 지우는 즉시 쓸 수 없게 됩니다.
- 올린 내용은 모두 GitHub 기록에 남아 예전 상태로 되돌릴 수 있습니다.

## 파일로 내용 바꾸기
| 바꿀 것 | 파일 |
|---|---|
| 전화, 이메일, 주소, 사업자번호 | `content/site.json` (채우면 자동으로 나타남) |
| 공지사항 | `content/notices.json` (맨 위에 추가, `id`는 겹치지 않게) |
| 언론보도 | `content/press.json` |
| 은퇴정보 글 | `content/info.json` |
| 연혁 | `content/history.json` |
| 첫 화면 배너, 멘토 | `content/slides.json`, `content/mentors.json` |
| 그 밖의 페이지 글, 메뉴 | `src/pages.mjs` |
| 사진 | `public/assets/` |

## 내 컴퓨터에서 확인하기
`node build.mjs` 를 실행하고 `dist/index.html`을 엽니다. (Node 18 이상)

## 검색 노출
확인이 끝나기 전까지 검색에 나오지 않게 해 두었습니다. `content/site.json`의 `allowSearch`를 `true`로 바꾸면 검색 노출과 사이트맵이 켜집니다.

## 주의
- 사진은 일반 파일로 올립니다. Git LFS를 쓰면 배포 후 사진이 깨질 수 있습니다.
- 공개 저장소이므로 회원 명단이나 계좌번호를 넣지 않습니다.
