/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  price: number;
  category: 'Bagues' | 'Colliers' | 'Bracelets' | 'Boucles d\'oreilles' | 'Accessoires';
  imageUrl: string;
  gallery?: string[];
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Customer {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  zipCode: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}

export type ViewType = 'home' | 'product' | 'checkout' | 'dna' | 'service-client' | 'admin';

export type ViewState = 
  | { type: 'home' }
  | { type: 'product', product: Product }
  | { type: 'checkout' }
  | { type: 'dna' }
  | { type: 'service-client' }
  | { type: 'admin' };
