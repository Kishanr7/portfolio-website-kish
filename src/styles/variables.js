import { css } from 'styled-components';

// One serif for everything, black on white, plain underlined blue links. System fonts only, so nothing to download.
const variables = css`
  :root {
    --bg: #ffffff;
    --text: #1f1f1f;
    --muted: #5b5b5b;
    --rule: #dcdcdc;
    --link: #1a4fb4;
    --link-hover: #0c2f73;
    --mark: #fff3b0;
    --code-bg: #f3f3f1;
    --focus: #1a4fb4;
    --serif: Charter, 'Bitstream Charter', 'Sitka Text', Cambria, Georgia, serif;
    --mono: ui-monospace, 'Cascadia Mono', Consolas, Menlo, monospace;
    --measure: 42rem;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #161616;
      --text: #e8e6e1;
      --muted: #a6a39c;
      --rule: #383838;
      --link: #8fb3ff;
      --link-hover: #c3d5ff;
      --mark: #4a4220;
      --code-bg: #242424;
      --focus: #8fb3ff;
    }
  }
`;

export default variables;
