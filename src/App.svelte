<script lang="ts">
  import favicon from './lib/assets/favicon.svg';
  import { fromBasejuso, toBasejuso } from '@tktb-tess/basejuso';
  import { encode, decode } from './lib/modules/convert';
  import { APP_NAME } from './lib/modules/const';
  import Form from './lib/components/Form.svelte';
  import { onMount } from 'svelte';

  onMount(() => {
    Object.defineProperties(window, {
      toBasejuso: {
        value: toBasejuso,
        enumerable: true,
      },
      fromBasejuso: {
        value: fromBasejuso,
        enumerable: true,
      },
      encode: {
        value: encode,
        enumerable: true,
      },
      decode: {
        value: decode,
        enumerable: true,
      },
    });
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>{APP_NAME}</title>
</svelte:head>

<div class="cntn-rt">
  <header>
    <h1>{APP_NAME}</h1>
  </header>
  <aside class="l"></aside>
  <main>
    <Form />
  </main>
  <aside class="r"></aside>
  <footer></footer>
</div>

<style>
  @layer component {
    .cntn-rt {
      display: grid;

      grid-template-areas:
        'h h h'
        'l m r'
        'f f f';

      grid-template-columns:
        minmax(min(18rem, 50%), 1fr)
        minmax(0, 72rem)
        minmax(min(18rem, 50%), 1fr);

      @media (width < 80rem) {
        grid-template-areas: 'h' 'm' 'f';
        grid-template-columns: auto;
      }

      grid-template-rows: auto 1fr auto;
    }

    header,
    aside,
    footer {
      background-color: var(--color-side);
    }

    header {
      grid-area: h;
      display: grid;
      place-content: safe center;
      block-size: 10rem;

      > h1 {
        font-size: 2.5rem;
        font-weight: 250;
        text-align: center;
      }
    }

    aside {
      display: flow-root;

      @media (width < 80rem) {
        display: none;
      }
    }

    .l {
      grid-area: l;
    }

    .r {
      grid-area: r;
    }

    footer {
      grid-area: f;
      display: flow-root;
    }

    main {
      grid-area: m;
      display: grid;
      padding: 4rem 1rem;
      gap: 1rem;
    }
  }
</style>
