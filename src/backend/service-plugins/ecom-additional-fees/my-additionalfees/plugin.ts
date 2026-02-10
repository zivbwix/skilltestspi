import { additionalFees } from '@wix/ecom/service-plugins';

additionalFees.provideHandlers({
  calculateAdditionalFees: async ({ request, metadata }) => {
    try {
      // Debug logging to understand request structure
      console.log('[Additional Fees] Plugin called');
      console.log('[Additional Fees] Request keys:', Object.keys(request || {}));
      console.log('[Additional Fees] Request received:', JSON.stringify(request, null, 2));
      console.log('[Additional Fees] Metadata:', JSON.stringify(metadata, null, 2));

      // Access line items from request
      const lineItems = request.lineItems || [];
      console.log('[Additional Fees] Line items found:', lineItems.length > 0);

      console.log('[Additional Fees] Line items count:', lineItems.length);
      console.log('[Additional Fees] Line items details:', JSON.stringify(lineItems, null, 2));

      // Filter line items with quantity > 1
      const itemsWithMultipleQuantity = lineItems.filter((item) => {
        // Access quantity - handle both string and number types
        const rawQuantity = item.quantity || 0;
        const quantityNum = typeof rawQuantity === 'string' 
          ? parseInt(rawQuantity, 10) 
          : (typeof rawQuantity === 'number' ? rawQuantity : 0);
        
        console.log('[Additional Fees] Item ID:', item._id, 'Quantity (raw):', rawQuantity, 'Quantity (parsed):', quantityNum);
        return quantityNum > 1;
      });

      console.log('[Additional Fees] Items with quantity > 1:', itemsWithMultipleQuantity.length);

      // If no items have quantity > 1, return empty fees
      if (itemsWithMultipleQuantity.length === 0) {
        console.log('[Additional Fees] No items with quantity > 1, returning empty fees');
        return {
          additionalFees: [],
          currency: metadata.currency || 'EUR',
        };
      }

      // Create additional fees for each item with quantity > 1
      const fees = itemsWithMultipleQuantity
        .filter((item) => !!item._id) // Only include items with valid IDs
        .map((item) => {
          return {
            code: `quantity-fee-${item._id}`,
            name: 'Multiple Quantity Fee',
            translatedName: 'Multiple Quantity Fee',
            price: '5.00', // €5 fee as string
            taxDetails: {
              taxable: true,
            },
            lineItemIds: [item._id!], // Apply fee to this specific line item (non-null assertion safe due to filter)
          };
        });

      console.log('[Additional Fees] Returning fees:', JSON.stringify(fees, null, 2));

      return {
        additionalFees: fees,
        currency: metadata.currency || 'EUR',
      };
    } catch (error) {
      console.error('[Additional Fees] Error calculating fees:', error);
      console.error('[Additional Fees] Error stack:', error instanceof Error ? error.stack : 'No stack trace');
      // Return empty fees on error to avoid breaking checkout
      return {
        additionalFees: [],
        currency: metadata.currency || 'EUR',
      };
    }
  },
});
