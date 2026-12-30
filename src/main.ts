import './style/app.css';
import { mount } from 'svelte';
import App from './App.svelte';

const target = document.getElementById('spa-root');

if (!(target instanceof HTMLDivElement)) {
  throw TypeError('!');
}

const app = mount(App, { target });
export default app;
