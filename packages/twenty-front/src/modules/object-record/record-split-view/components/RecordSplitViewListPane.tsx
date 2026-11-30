import { styled } from '@linaria/react';
import { isDefined } from 'twenty-shared/utils';

import { contextStoreCurrentObjectMetadataItemIdComponentState } from '@/context-store/states/contextStoreCurrentObjectMetadataItemIdComponentState';
import { contextStoreCurrentViewIdComponentState } from '@/context-store/states/contextStoreCurrentViewIdComponentState';
import { RecordIndexContainerGater } from '@/object-record/record-index/components/RecordIndexContainerGater';
import { RecordSplitViewListContextStoreEffect } from '@/object-record/record-split-view/components/RecordSplitViewListContextStoreEffect';
import { RECORD_SPLIT_VIEW_LIST_PANE_WIDTH } from '@/object-record/record-split-view/constants/RecordSplitViewListPaneWidth';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';

const StyledListPane = styled.div`
  display: flex;
  flex: 0 0 auto;
  min-height: 0;
  width: ${RECORD_SPLIT_VIEW_LIST_PANE_WIDTH}px;
`;

type RecordSplitViewListPaneProps = {
  label: string;
};

export const RecordSplitViewListPane = ({
  label,
}: RecordSplitViewListPaneProps) => {
  const contextStoreCurrentObjectMetadataItemId = useAtomComponentStateValue(
    contextStoreCurrentObjectMetadataItemIdComponentState,
  );
  const contextStoreCurrentViewId = useAtomComponentStateValue(
    contextStoreCurrentViewIdComponentState,
  );

  const isContextStoreReady =
    isDefined(contextStoreCurrentObjectMetadataItemId) &&
    isDefined(contextStoreCurrentViewId);

  return (
    <StyledListPane role="region" aria-label={label}>
      <RecordSplitViewListContextStoreEffect />
      {isContextStoreReady && (
        <RecordIndexContainerGater key={contextStoreCurrentViewId} />
      )}
    </StyledListPane>
  );
};
