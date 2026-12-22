// SPDX-License-Identifier: LicenseRef-Blockscout

<<<<<<< HEAD
import React from 'react';

import useApiQuery from 'src/api/hooks/useApiQuery';

import config from 'src/config';
import { route } from 'src/shared/router/routes';
import TokenValueInterchainBase from 'src/shared/values/entity/TokenValueInterchain';

import resolveInterchainTokenAddress from './resolveInterchainTokenAddress';

type Props = React.ComponentProps<typeof TokenValueInterchainBase> & {
  transactionHash?: string;
};

const TokenValueInterchain = ({
  token,
  tokenEntityProps,
  chain,
  transactionHash,
  amount,
  ...rest
}: Props) => {
  const isCurrentChain = chain?.id === config.chain.id;
  const tokenTransfersQuery = useApiQuery('core:tx_token_transfers', {
    pathParams: { hash: transactionHash },
    queryOptions: {
      enabled: isCurrentChain && Boolean(transactionHash),
      staleTime: Infinity,
    },
    logError: false,
  });

  const localTokenAddress = React.useMemo(() => {
    return resolveInterchainTokenAddress(token, amount, tokenTransfersQuery.data?.items);
  }, [ amount, token, tokenTransfersQuery.data?.items ]);

  const localToken = React.useMemo(() => {
    return localTokenAddress ? { ...token, address_hash: localTokenAddress } : token;
  }, [ localTokenAddress, token ]);

  const fallbackHref = isCurrentChain && !localTokenAddress ?
    route({ pathname: '/address/[hash]', query: { hash: token.address_hash } }) :
    undefined;

  return (
    <TokenValueInterchainBase
      { ...rest }
      amount={ amount }
      chain={ chain }
      token={ localToken }
      tokenEntityProps={{
        ...tokenEntityProps,
        href: tokenEntityProps?.href ?? fallbackHref,
      }}
=======
import type { BoxProps } from '@chakra-ui/react';
import React from 'react';

import type { TokenInfo } from '@blockscout/interchain-indexer-types';
import type { ExternalChain } from 'src/shared/external-chains/types';

import type { EntityProps as TokenEntityProps } from 'src/slices/token/components/entity/TokenEntity';
import TokenEntityInterchain from 'src/slices/token/components/entity/TokenEntityInterchain';

import { isNativeToken, toCoreTokenType } from 'src/features/cross-chain-txs/utils/token-type';

import type { Props as AssetValueProps } from 'src/shared/values/entity/AssetValue';
import AssetValue from 'src/shared/values/entity/AssetValue';

interface Props extends Omit<AssetValueProps, 'asset'> {
  token: TokenInfo;
  chain: ExternalChain | undefined;
  tokenEntityProps?: Omit<TokenEntityProps, 'token'> & BoxProps;
}

const TokenValueInterchain = ({ token, tokenEntityProps, chain, ...rest }: Props) => {

  const tokenInfo = React.useMemo(() => {
    return {
      symbol: token.symbol ?? null,
      address_hash: token.address_hash ?? '',
      icon_url: token.icon_url ?? null,
      name: token.name ?? null,
      type: toCoreTokenType(token.type),
      reputation: null,
    };
  }, [ token.address_hash, token.icon_url, token.name, token.symbol, token.type ]);

  const asset = (
    <TokenEntityInterchain
      token={ tokenInfo }
      chain={ chain }
      noCopy
      onlySymbol
      noLink={ isNativeToken(token.type) }
      w="fit-content"
      ml={ 2 }
      icon={{ marginRight: 1, marginRightShield: '14px' }}
      { ...tokenEntityProps }
    />
  );
  return (
    <AssetValue
      asset={ asset }
      decimals={ token.decimals }
      overflow={ rest.loading ? 'hidden' : 'visible' }
      { ...rest }
>>>>>>> v2.14.0
    />
  );
};

<<<<<<< HEAD
export default TokenValueInterchain;
=======
export default React.memo(TokenValueInterchain);
>>>>>>> v2.14.0
