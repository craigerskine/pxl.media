// instant page
import 'instant.page';

// icons
import 'iconify-icon';

// twind
import { install, injectGlobal } from '@twind/core';
import presetAutoprefix from '@twind/preset-autoprefix';
import presetTailwind from '@twind/preset-tailwind';
import presetLineClamp from '@twind/preset-line-clamp';
install({
  presets: [presetAutoprefix(), presetTailwind(), presetLineClamp()],
  darkMode: 'class',
  hash: false,
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '960px',
    },
    extend: {
      colors: ({ theme }) => {
        // gray: { 950: '#030712' },
        // slate: { 950: '#020617' },
        // zinc: { 950: '#09090B' },
        // neutral: { 950: '#0A0A0A' },
        // stone: { 950: '#0C0A09' },
        const base = {
          ...theme('colors.zinc'),
          950: '#09090B',
        }

        return {
          brand: theme('colors.red'),
          base,
          surface: base[900],
        }
      },
      fontSize: {
        80: ['80%', { lineHeight: 1 }],
      },
      fontFamily: ({ theme }) => ({
        sans: ['Roboto', ...theme('fontFamily.sans')],
      }),
      boxShadow: {
        solid: '4px 4px 0 rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        'sway': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'sway': 'sway 1.5s steps(6) infinite alternate',
      },
    },
  },
  rules: [
    ['text-wrap-(unset|wrap|nowrap|balance)', 'textWrap'],
    ['bg-gradient-radial', 'bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))]'],
    ['bg-gradient-conic', 'bg-[conic-gradient(from_180deg,var(--tw-gradient-stops))]'],
    ['bg-close', { 'background-image': 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' width=\'1em\' height=\'1em\' fill=\'rgba(128,128,128,1)\'><g><path d=\'M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z\' /></g></svg>")', }],
    ['container-', ({ $$ }) => `mx-auto w-full max-w-${$$}`],
  ],
});
injectGlobal`
  :root {
    --shadow-outline: inset 0 1px 0 0 color-mix(in oklab, currentColor 10%, transparent), 0 0 0 1px rgba(0,0,0,.75);
    --shadow-surface: 0 4px 10px rgba(0,0,0,.25);
    --shadow-surface-well: inset 0 0 10px rgba(0,0,0,.1), inset 0 1px 0 1px rgba(0,0,0,.1), 0 1px 0 rgba(255,255,255,.1);
    --shadow-btn: inset 0 1px 0 rgba(255,255,255,.03);
    --ease-bounce: linear( 0, 0.004, 0.016, 0.035, 0.062, 0.098, 0.141 11.4%, 0.25, 0.39, 0.562, 0.764, 1 30.3%, 0.847 34.8%, 0.787, 0.737, 0.699, 0.672, 0.655, 0.65, 0.656, 0.672, 0.699, 0.738, 0.787, 0.847 61.7%, 1 66.2%, 0.946, 0.908, 0.885 74.2%, 0.879, 0.878, 0.879, 0.885 79.5%, 0.908, 0.946, 1 87.4%, 0.981, 0.968, 0.96, 0.957, 0.96, 0.968, 0.981, 1);
  }
  @layer base {
    :focus-visible { @apply outline-(& 2 current offset-1) rounded-sm; }
    .tippy-box[data-state="hidden"] { @apply opacity-0 scale-90; }
    [data-tippy-root] { @apply max-w-[calc(100vw-10px)]; }
    .surface {
      @apply
        bg-surface/30
        relative
        [corner-shape:squircle]
        bg-gradient-to-b
        from-white/5
        shadow-[var(--shadow-btn),var(--shadow-outline),var(--shadow-surface)]
        before:(content-[''] pointer-events-none absolute inset-0 rounded-[inherit] [corner-shape:inherit] border border-transparent bg-gradient-to-r from-white/5 via-white/20 to-white/5 [mask:linear-gradient(white_0_0)_padding-box_exclude,linear-gradient(white_0_0)])
      ;
      &.surface-well {
        @apply
          from-transparent
          to-transparent
          shadow-[var(--shadow-surface-well)]
          before:hidden
        ;
      }
    }
    .btn {
      @apply
        px-[1em]
        min-w-[2.75rem]
        min-h-[2.75rem]
        font-semibold
        inline-flex
        items-center
        justify-center
        gap-1.5
        cursor-pointer
        rounded-lg
        transition
        [&:hover,&[aria-pressed=true]]:(bg-white/5 text-base-200)
        [&:where(.btn-quiet)]:(bg-transparent from-white/0 shadow-none before:opacity-0 [&:hover,&[aria-pressed=true]]:(from-white/5 shadow-[var(--shadow-btn),var(--shadow-outline)] before:opacity-100))
        [&:where(.btn-square,.btn-circle)]:(p-0 text-xl)
        [&:where(.btn-circle)]:rounded-full
        [&:where([disabled],.btn-disabled)]:(pointer-events-none opacity-50)
      ;
    }
    .tippy-box { @apply bg-base-950 text-(base-400 xs) font-semibold relative outline-(& 1 base-950/75 offset-2) opacity-100 scale-100 motion-safe:(transition); }
    .tippy-box[data-placement^="top"] > .tippy-arrow { @apply bottom-0 before:(bottom-[-7px] left-0 border-(t-[8px] r-[8px] b-0 l-[8px] t-[initial])) origin-top; }
    .tippy-box[data-placement^="bottom"] > .tippy-arrow { @apply top-0 before:(top-[-7px] left-0 border-(t-0 r-[8px] b-[8px] l-[8px] b-[initial])) origin-bottom; }
    .tippy-box[data-placement^="left"] > .tippy-arrow {@apply right-0 before:(right-[-7px] border-(t-[8px] r-0 b-[8px] l-[8px] l-[initial])) origin-left; }
    .tippy-box[data-placement^="right"] > .tippy-arrow { @apply left-0 before:(left-[-7px] border-(t-[8px] r-[8px] b-[8px] l-0 r-[initial]) origin-right); }
    .tippy-arrow { @apply w-4 h-4 text-base-950 absolute before:(content-[''] absolute border-(transparent solid)); }
    .tippy-content { @apply py-1 px-2 relative z-[1]; }
  }
`

// alpine
import Alpine from 'alpinejs';
import focus from '@alpinejs/focus';
import tippy from 'tippy.js';

document.addEventListener('alpine:init', () => {
  Alpine.data('app', () => ({
    query: new URLSearchParams(location.search).get('q'),
    slugify(text) {
      return text?.toString()
        .toLowerCase()
        .normalize('NFKD')
        .trim()
        .toLowerCase()
        .replace(/[^\w\-]+/g, '-')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
    },
    csv(text) {
      return text?.toString().replace(',', ', ')
    },
  }));


  // tooltip
  // magic: @focus="$tooltip('some tooltip')"
  Alpine.magic('tooltip', el => message => {
    let instance = tippy(el, { content: message })
    instance.show()
  });
  // directive: x-tooltip="'some tooltip'"
  Alpine.directive('tooltip', (el, { expression }, { evaluate }) => {
    tippy(el, { content: evaluate(expression) })
  });
});

Alpine.plugin(focus);
window.Alpine = Alpine;
Alpine.start();
