<script lang="ts">
  import { Ok, Err, type Result } from '../modules/types';
  import { encode, decode } from '../modules/convert';

  let inputText = $state('');
  let encoded = $state('');
  let decoded2 = $state<Result<string>>(Ok(''));
</script>

<div class="textarea-cont">
  <label for="text-input">Input</label>
  <textarea id="text-input" bind:value={inputText}></textarea>
  <p>{inputText.length * 16} bits</p>
  <button
    type="button"
    onclick={async () => {
      encoded = await encode(inputText);
    }}
  >
    Encode
  </button>
  <label for="text-encoded">deflate-raw/Basejuso</label>
  <textarea id="text-encoded" bind:value={encoded}></textarea>
  <p>{encoded.length * 16} bits</p>
  <button
    onclick={async (ev) => {
      ev.preventDefault();
      try {
        const value = await decode(encoded);
        decoded2 = Ok(value);
      } catch (e) {
        console.error(e);
        decoded2 = Err(e);
      }
    }}
  >
    Decode
  </button>

  <label for="text-decoded">Decoded</label>
  <textarea
    id="text-decoded"
    readonly
    value={decoded2.success ? decoded2.value : 'ERROR'}
  ></textarea>
  <p>{decoded2.success ? decoded2.value.length * 16 : 0} bits</p>
</div>

<style>
  @layer component {
    textarea {
      resize: none;
      font-family: monospace;
      height: 14rem;
      border: solid 1px #00000030;
      border-radius: 4px;
      width: 100%;
      padding: 0.25rem;
    }

    .textarea-cont {
      display: grid;
      gap: 1rem;
      min-height: 100lvh;
      place-content: center;
    }

    label,
    p {
      text-align: center;
    }

    button {
      background-color: light-dark(hsl(270 90 10), hsl(270 90 95));
      color: Canvas;
      border-radius: 4px;
      cursor: pointer;
      transition-property: opacity;
      transition-duration: 120ms;
      transition-timing-function: cubic-bezier(0.25, 0, 0, 1);
      align-self: center;
      padding: 0.25rem 1rem;

      @media (any-hover: hover) {
        &:hover {
          opacity: 0.75;
        }
      }
    }
  }
</style>
