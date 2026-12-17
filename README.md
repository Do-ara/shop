# 바람상점

## 소개

바람상점은 상품 목록, 상품 검색, 장바구니 기능을 살펴보는 교육용 쇼핑몰입니다. 실제 결제 기능은 없고 개인정보를 저장하지 않습니다. 장바구니 내용은 이 브라우저에 저장됩니다.

## 파일 역할

| 파일 | 역할 |
| --- | --- |
| `README.md` | 프로젝트 소개와 실행, 테스트, 배포 방법을 안내합니다. |
| `.env.example` | 비밀값 설정 예시이며, 현재 `PAYMENT_API_KEY` 값은 비어 있습니다. |
| `.github/copilot-instructions.md` | 프로젝트를 수정할 때 참고할 Copilot 작업 규칙입니다. |
| `.github/workflows/ci.yml` | GitHub에서 테스트를 실행하고, `main` 푸시 시 배포 작업을 실행합니다. |
| `.github/workflows/pages.yml` | `main` 푸시 또는 수동 실행으로 GitHub Pages에 배포합니다. |
| `.gitignore` | `.env`와 `node_modules/`를 Git에서 제외합니다. |
| `index.html` | 쇼핑몰 페이지의 HTML 구조입니다. |
| `style.css` | 쇼핑몰 화면의 모양과 배치를 정합니다. |
| `app.js` | 상품 표시, 검색, 장바구니 화면 동작을 연결합니다. |
| `app.test.js` | 화면 동작과 장바구니 이용 과정을 테스트합니다. |
| `cart.js` | 장바구니 수량 검증, 가격 합계, 배송비를 계산합니다. |
| `search.js` | 상품명 검색을 처리합니다. |
| `storage.js` | 브라우저에 장바구니를 저장하고 다시 불러옵니다. |
| `products.json` | 상품 이름, 번호, 가격을 담고 있습니다. |
| `package.json` | 프로젝트 실행과 테스트 명령을 정의합니다. |
| `tests/cart.test.mjs` | 장바구니와 가격 계산을 테스트합니다. |
| `tests/search.test.mjs` | 상품 검색을 테스트합니다. |
| `tests/storage.test.mjs` | 장바구니 저장과 복원을 테스트합니다. |
| `images/desk_scene.png` | 상품 화면에 사용하는 책상 장면 이미지입니다. |
| `images/mug_photo.png` | 머그컵 사진입니다. |
| `images/pouch_photo.png` | 파우치 사진입니다. |
| `docs/비밀값_점검표.md` | 저장소의 비밀값 점검 내용을 기록합니다. |
| `docs/장애보고서_v2.md` | 수량 입력 장애 실습 보고서입니다. |

## 준비

- Windows
- VS Code
- Node.js 22 이상
- Git

## 실행

VS Code에서 이 저장소를 열고 Copilot에게 다음과 같이 요청할 수 있습니다.

> 이 쇼핑몰을 내 컴퓨터에서 볼 수 있게 띄워 줘

또는 VS Code 터미널에서 다음 명령을 실행한 뒤, 터미널에 표시된 로컬 서버 주소를 브라우저에서 여세요.

```powershell
npm start
```

PowerShell이 `npm.ps1` 실행을 막으면 `npm.cmd start`를 사용하세요. 현재 설정의 기본 주소는 `http://localhost:8080`입니다. `index.html` 파일을 더블클릭해서 열지 마세요.

## 테스트

PowerShell 터미널에서 실행합니다.

```powershell
npm test
```

PowerShell이 `npm.ps1` 실행을 막으면 다음 명령을 사용하세요.

```powershell
npm.cmd test
```

현재 테스트는 총 31개입니다.

## 배포

[바람상점 GitHub Pages](https://do-ara.github.io/shop/)

## 장애 사례

[장애 보고서 v2](docs/장애보고서_v2.md)

## 한계

실제 결제, 회원 기능, 주문 접수 기능은 없습니다. 화면에 표시되는 합계는 브라우저에서 보여 주기 위한 값입니다. 실제 서비스에서는 서버에서도 가격과 주문 내용을 다시 계산하고 확인해야 합니다.
