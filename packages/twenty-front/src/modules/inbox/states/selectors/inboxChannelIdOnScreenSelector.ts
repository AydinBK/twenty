import { isDefined } from 'twenty-shared/utils';

import { inboxRecordRouteObjectNamesSelector } from '@/ai-chat/states/selectors/inboxRecordRouteObjectNamesSelector';
import { aiChatThreadObjectMetadataItemSelector } from '@/ai-chat/threads/states/selectors/aiChatThreadObjectMetadataItemSelector';
import { MAIN_CONTEXT_STORE_INSTANCE_ID } from '@/context-store/constants/MainContextStoreInstanceId';
import { contextStoreCurrentViewIdComponentState } from '@/context-store/states/contextStoreCurrentViewIdComponentState';
import { inboxSelectedChannelViewSelector } from '@/inbox/states/selectors/inboxSelectedChannelViewSelector';
import { getInboxViewChannelId } from '@/inbox/utils/getInboxViewChannelId';
import { createAtomSelector } from '@/ui/utilities/state/jotai/utils/createAtomSelector';
import { viewFromViewIdFamilySelector } from '@/views/states/selectors/viewFromViewIdFamilySelector';

export const inboxChannelIdOnScreenSelector = createAtomSelector<string | null>(
  {
    key: 'inboxChannelIdOnScreenSelector',
    get: ({ get }) => {
      if (!isDefined(get(inboxRecordRouteObjectNamesSelector))) {
        return get(inboxSelectedChannelViewSelector)?.channelId ?? null;
      }

      const contextStoreCurrentViewId = get(
        contextStoreCurrentViewIdComponentState,
        { instanceId: MAIN_CONTEXT_STORE_INSTANCE_ID },
      );
      const aiChatThreadObjectMetadataItem = get(
        aiChatThreadObjectMetadataItemSelector,
      );

      if (
        !isDefined(contextStoreCurrentViewId) ||
        !isDefined(aiChatThreadObjectMetadataItem)
      ) {
        return null;
      }

      return getInboxViewChannelId({
        view: get(viewFromViewIdFamilySelector, {
          viewId: contextStoreCurrentViewId,
        }),
        inboxThreadFields: aiChatThreadObjectMetadataItem.fields,
      });
    },
  },
);
