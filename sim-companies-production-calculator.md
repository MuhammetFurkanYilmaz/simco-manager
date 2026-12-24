---
title: Sim Companies Production Calculator
description: >-
  Sim Companies production calculator: cost per unit, profit per hour, break-even prices,
  contract or market selling, upgrade payback and make-or-buy for a whole production chain.
permalink: /sim-companies-production-calculator/
image: /assets/overview.png
---

# Sim Companies Production Calculator

Is a product worth producing, and is it cheaper to make its inputs yourself or to buy them? **SimCo Manager** calculates it from your own buildings, bonuses and the current exchange prices.

It works inside the game as a browser extension for [Chrome](https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn) and [Firefox](https://addons.mozilla.org/en-US/firefox/addon/simco-manager/), and on your phone at **[SimCo Manager Web](https://api.simcomanager.dpdns.org/web/#/production/top)**, with nothing to install.

## What it calculates

- **Cost per unit** and the full production cost breakdown
- **Profit per hour** when you sell on the exchange (transport and the 4% fee) or by contract (half the transport, no fee)
- **Break-even prices** for both ways of selling
- **Building upgrade payback:** what one more level earns, what it adds to your administration overhead, and how long it takes to pay back
- **Production chain:** make or buy for every input, the saving per unit, and the optimum number of levels before the extra administration overhead eats the gain
- **Most profitable production:** every product of a building, ranked by profit per level per hour
- **Forest nursery:** cost, profit and growing time of a tree at every quality

In the game, the Production Helper with its details, and the Production Chain:

<p align="center">
  <img src="{{ '/assets/production-helper-summary.webp' | relative_url }}" alt="Sim Companies production calculator for crude oil with profit per hour and whether an upgrade pays off" width="250" height="440">
  <img src="{{ '/assets/production-helper-details.webp' | relative_url }}" alt="Sim Companies production cost, exchange and contract profit, break-even prices and upgrade projection" width="250" height="471">
  <img src="{{ '/assets/production-chain.webp' | relative_url }}" alt="Sim Companies production chain planner with make or buy for every input" width="250" height="501">
</p>

## Use it

- **On a computer:** install the extension for [Chrome, Edge, Brave or Opera](https://chromewebstore.google.com/detail/mhfcldjjadgfcjbnijcdnfndbeemnahn) or [Firefox](https://addons.mozilla.org/en-US/firefox/addon/simco-manager/). The production panel opens on the building's page in the game.
- **On a phone:** open [SimCo Manager Web](https://api.simcomanager.dpdns.org/web/): [most profitable production](https://api.simcomanager.dpdns.org/web/#/production/top), [production chain](https://api.simcomanager.dpdns.org/web/#/production/chain), [tree nursery](https://api.simcomanager.dpdns.org/web/#/production/grow), [construction](https://api.simcomanager.dpdns.org/web/#/production/construction).

The production calculator, nursery and construction need Plus; the production chain and the most profitable production need Pro. [Pro can be earned for free]({{ '/#plans' | relative_url }}).

## FAQ

**How is production profit calculated in Sim Companies?**
Revenue at the exchange or contract price, minus the cost of inputs, wages with your administration overhead, transport and, on the exchange, the 4% fee. The calculator uses your production bonus, building levels and the quality you produce.

**Should I sell by contract or on the exchange?**
A contract saves the 4% exchange fee and half of the transport, but is usually priced below the market. The calculator shows both profits side by side.

**Is SimCo Manager made by Sim Companies?**
No. It is an independent tool and is not affiliated with Sim Companies.

More tools: [retail calculator]({{ '/sim-companies-retail-calculator/' | relative_url }}) · [market prices]({{ '/sim-companies-market-prices/' | relative_url }}) · [all features]({{ '/' | relative_url }})
