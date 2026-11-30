import { registerRootComponent } from 'expo';
import { warmupBackend } from './src/services/djangoApi';
import App from './App';

// Fire server wake-up immediately when the user taps the app icon (before React mounts)
warmupBackend();

registerRootComponent(App);
