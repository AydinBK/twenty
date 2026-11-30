import { styled } from '@linaria/react';
import { type ReactNode } from 'react';

import { ContextStoreComponentInstanceContext } from '@/context-store/states/contexts/ContextStoreComponentInstanceContext';
import { type EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { RecordSplitViewListPane } from '@/object-record/record-split-view/components/RecordSplitViewListPane';
import { RECORD_SPLIT_VIEW_LIST_CONTEXT_STORE_INSTANCE_ID } from '@/object-record/record-split-view/constants/RecordSplitViewListContextStoreInstanceId';
import { RecordSplitViewContext } from '@/object-record/record-split-view/contexts/RecordSplitViewContext';
import { isRecordSplitViewListShownFamilyState } from '@/object-record/record-split-view/states/isRecordSplitViewListShownFamilyState';
import { useAtomFamilyState } from '@/ui/utilities/state/jotai/hooks/useAtomFamilyState';

const StyledSplitView = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
`;

const StyledRecordPane = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  min-width: 0;
`;

type RecordSplitViewProps = {
  objectMetadataItem: EnrichedObjectMetadataItem;
  children: ReactNode;
};

export const RecordSplitView = ({
  objectMetadataItem,
  children,
}: RecordSplitViewProps) => {
  const [isListShown, setIsListShown] = useAtomFamilyState(
    isRecordSplitViewListShownFamilyState,
    objectMetadataItem.id,
  );

  return (
    <RecordSplitViewContext.Provider
      value={{
        isListShown,
        toggleList: () => setIsListShown(!isListShown),
      }}
    >
      <StyledSplitView>
        {isListShown && (
          <ContextStoreComponentInstanceContext.Provider
            value={{
              instanceId: RECORD_SPLIT_VIEW_LIST_CONTEXT_STORE_INSTANCE_ID,
            }}
          >
            <RecordSplitViewListPane label={objectMetadataItem.labelPlural} />
          </ContextStoreComponentInstanceContext.Provider>
        )}
        <StyledRecordPane>{children}</StyledRecordPane>
      </StyledSplitView>
    </RecordSplitViewContext.Provider>
  );
};
