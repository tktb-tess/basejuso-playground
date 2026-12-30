<script lang="ts">
  import favicon from './lib/assets/favicon.svg';
  import { fromBasejuso, toBasejuso } from '@tktb-tess/basejuso';
  import { encode, decode } from './lib/modules/convert';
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
</svelte:head>

<div>
  <header></header>
  <aside></aside>
  <main>
    <Form />
  </main>
  <aside></aside>
  <footer></footer>
</div>

<style>
  @layer component {
    main {
      display: flow-root;
      max-width: 80rem;
      margin-inline: auto;
      background-color: var(--color-main);
      padding-inline: 1rem;
    }
  }
</style>
