import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { ADD, REMOVE, EDITOR, providerMechanism } from '../src/provider-registration';

test('prefers automatic registration only with the full legacy command pair', () => {
  assert.equal(providerMechanism([ADD, REMOVE]), 'legacy');
  assert.equal(providerMechanism([ADD, REMOVE, EDITOR]), 'legacy');
  assert.equal(providerMechanism([ADD]), 'unavailable');
  assert.equal(providerMechanism([REMOVE]), 'unavailable');
});

test('uses guided setup when only the Assistant editor can manage providers', () => {
  assert.equal(providerMechanism([EDITOR]), 'assistant-editor');
  assert.equal(providerMechanism([ADD, EDITOR]), 'assistant-editor');
  assert.equal(providerMechanism(['authentication.configureProviders']), 'unavailable');
  assert.equal(providerMechanism([]), 'unavailable');
});
