import { useLocation } from 'react-router-dom';

import { inboxRecordRouteObjectNamesSelector } from '@/ai-chat/states/selectors/inboxRecordRouteObjectNamesSelector';
import { inboxChannelIdOnScreenSelector } from '@/inbox/states/selectors/inboxChannelIdOnScreenSelector';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { isInboxPath } from '~/utils/isInboxPath';

export const useInboxChannelIdOnScreen = () => {
  const { pathname } = useLocation();
  const inboxRecordRouteObjectNames = useAtomStateValue(
    inboxRecordRouteObjectNamesSelector,
  );
  const inboxChannelIdOnScreen = useAtomStateValue(
    inboxChannelIdOnScreenSelector,
  );

  return {
    isInboxOnScreen: isInboxPath({ pathname, inboxRecordRouteObjectNames }),
    channelIdOnScreen: inboxChannelIdOnScreen,
  };
};
