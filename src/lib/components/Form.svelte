<script lang="ts">
  import { Ok, Err, type Result } from '../modules/types';
  import { encode, decode } from '../modules/convert';

  let inputText = $state('');
  let encoded = $state('');
  let decoded2 = $state<Result<string>>(Ok(''));
</script>

<div class="textarea-x">
  <label for="text-input">Input</label>
  <textarea class="text-theme-1" id="text-input" bind:value={inputText}></textarea>
  <p>{inputText.length * 16} bits</p>
</div>
<button
  class="btn-theme-1 hov foc"
  type="button"
  onclick={async () => {
    encoded = await encode(inputText);
  }}
>
  Encode
</button>
<div class="textarea-x">
  <label for="text-encoded">deflate-raw/Basejuso</label>
  <textarea class="text-theme-1" id="text-encoded" bind:value={encoded}></textarea>
  <p>{encoded.length * 16} bits</p>
</div>
<button
  class="btn-theme-1 hov foc"
  type="button"
  onclick={async () => {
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
<div class="textarea-x">
  <label for="text-decoded">Decoded</label>
  <textarea
    class="text-theme-1"
    id="text-decoded"
    readonly
    value={decoded2.success ? decoded2.value : 'ERROR'}
  ></textarea>
  <p>{decoded2.success ? decoded2.value.length * 16 : 0} bits</p>
</div>

<style>
  @layer component {
    .textarea-x {
      display: grid;
      gap: 0.25rem;

      > label {
        text-align: center;
      }
    }

    p {
      text-align: center;
    }

    button {
      justify-self: safe center;
    }
  }
</style>
