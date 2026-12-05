# Guide Ponder de Create : scènes de R à W

Create 6.0.10 pour Minecraft 1.21.1, fichiers générés du dépôt Creators-of-Create/Create (tag mc1.21.1-6.0.10), licence MIT. Voir LICENSE-create.txt.
Chaque scène est une leçon animée du jeu ; son nom est souvent celui du bloc, en anglais.

## radial_chassis : Attaching blocks using Radial Chassis

- Radial Chassis connect to identical Chassis blocks in a row
- When one is moved by a Contraption, the others are dragged with it
- The side faces of a Radial Chassis can be made Sticky
- Click again to make all other sides sticky
- Sneak and Right-Click with an empty hand to remove the slime
- Whenever a Block is next to a sticky face...
- ...it will attach all reachable blocks within a radius on that layer
- Using a Wrench, a precise Radius can be specified for this chassis
- Blocks not reachable by any sticky face will not attach

## redstone_contact : Redstone Contacts

- Redstone Contacts facing each other will emit a redstone signal
- This still applies when one of them is part of a moving Contraption

## redstone_link : Using Redstone Links

- Redstone Links can transmit redstone signals wirelessly
- Right-click while Sneaking to toggle receive mode
- A simple Right-click with a Wrench can do the same
- Receivers emit the redstone power of transmitters within 256 blocks
- Placing items in the two slots can specify a Frequency
- Only the links with matching Frequencies will communicate

## redstone_requester : Automated orders with Redstone Requesters

- Right-click a Stock link before placement to connect to its network
- Just like Stock tickers, Redstone requesters can order items from the logistics network
- Right-click the requester to open its configuration UI
- The order set in the UI will be requested on every redstone pulse
- Alternatively, the requester can be fully configured before placement
- Right-click a Stock keeper with it and set the desired order there

## repackager : Merging packages from a request

- Sometimes, it is crucial for logistical requests to arrive as a single package
- Order A
- Order B
- Otherwise, other packages could arrive inbetween
- When this is the case, redirect packages to an inventory
- Attach a re-packager, and power it with redstone
- Once all fragments arrived, they will be exported as a new package
- Now, requested items arrive together and in a predictable order

## rope_pulley : Moving Structures using Rope Pulleys

- Rope Pulleys can move blocks vertically when given Rotational Force
- Direction and Speed of movement depend on the Rotational Input

## rope_pulley_attachment : Moving Pulleys as part of a Contraption

- Whenever Pulleys are themselves being moved by a Contraption...
- ...its attached structure will be dragged with it
- Mind that pulleys are only movable while stopped

## rope_pulley_modes : Movement Modes of the Rope Pulley

- Whenever Pulleys stop moving, the moved structure reverts to blocks
- It can be configured never to revert to solid blocks, or only at the location it started at

## rope_pulley_multi_rope : Synchronised Pulley Movement

- Whenever a pulley assembles a contraption...
- ...other pulleys on the same layer will connect to the structure
- They do not require to be powered, the effect is purely cosmetic

## rose_quartz_lamp : Rose Quartz Lamps

- Rose Quartz Lamps activate on a Redstone signal
- They will continue to emit redstone power afterwards
- When multiple lamps are arranged in a group...
- ...activating a Lamp will focus the signal to it, deactivating all others
- Comparators output based on the distance to a powered lamp
- The Lamps can also be toggled manually using a Wrench

## rotation_speed_controller : Using the Rotational Speed Controller

- Rot. Speed Controllers relay rotation from their axis to a Large Cogwheel above them
- Using the value panel on its side, the conveyed speed can be configured

## sail : Assembling Windmills using Sails

- Sails are handy blocks to create Windmills with
- They will attach to blocks and each other without the need of Super Glue or Chassis Blocks
- Right-Click with Dye to paint them
- Right-Click with Shears to turn them back into frames

## sail_frame : Assembling Windmills using Sail Frames

- Sail Frames are handy blocks to create Windmills with
- They will attach to blocks and each other without the need of Super Glue or Chassis Blocks

## sequenced_gearshift : Controlling Rotational Speed using Sequenced Gearshifts

- Seq. Gearshifts relay rotation by following a timed list of instructions
- Right-click it to open the Configuration UI
- Upon receiving a Redstone Signal, it will start running its configured sequence
- Once finished, it waits for the next Redstone Signal and starts over
- A redstone comparator can be used to read the current progress

## shaft : Relaying rotational force using Shafts

- Shafts will relay rotation in a straight line.

## shaft_casing : Encasing Shafts

- Brass or Andesite Casing can be used to decorate Shafts

## smart_chute : Filtering Items using Smart Chutes

- Smart Chutes are vertical chutes with additional control
- Items in the filter slot specify what to extract or transfer
- Use the value panel to specify the extracted stack size
- Redstone power will prevent Smart Chutes from acting.

## smart_observer : Advanced detection with Smart Observers

- Smart Observers can be used to detect a variety of events
- It can detect items or fluids inside of generic containers
- The filter slot can be used to look for specific contents only
- It also activates when the block itself matches the filter
- Additionally, smart observers can monitor belts, chutes and pipes
- ...and will emit a pulse, if an item enters or exits a funnel

## smart_pipe : Controlling Fluid flow using Smart Pipes

- Smart pipes can help control flows by fluid type
- When placed directly at the source, they can specify the type of fluid to extract
- Simply Right-Click their filter slot with any item containing the desired fluid
- When placed further down a pipe network, smart pipes will only let matching fluids continue

## speedometer : Monitoring Kinetic information using the Speedometer

- The Speedometer displays the current Speed of attached components
- When wearing Engineers' Goggles, the player can get more detailed information from the Gauge
- Comparators can emit analog Redstone Signals relative to the Speedometer's measurements

## spout_filling : Filling Items using a Spout

- The Spout can fill fluid holding items provided beneath it
- The content of a Spout cannot be accessed manually
- Instead, Pipes can be used to supply it with fluids
- The Input items can be placed on a Depot under the Spout
- When items are provided on a belt...
- The Spout will hold and process them automatically

## stabilized_bearings : Stabilized Contraptions

- Whenever Mechanical Bearings are themselves part of a moving Structure..
- ..they will attempt to keep themselves upright
- Once again, the bearing will attach to the block in front of it
- As a result, the entire sub-Contraption will stay upright

## steam_engine : Setting up Steam Engines

- Steam Engines can be placed on a Fluid Tank
- Clicking the engine with a Shaft creates the Kinetic Output
- With sufficient Heat, Water and Boiler space...
- ...they will generate Rotational Force
- The minimal setup requires 4 Fluid Tanks
- With the help of Blaze Burners, the power output can be increased
- Higher power levels require more Water, Size and Heat
- The boiler's current power level can be inspected with Engineer's Goggles
- With each added power level, an additional Engine can output at full capacity
- Lvl 4
- 4 Engines
- Lvl 8
- 8 Engines

## steam_whistle : Setting up Steam Whistles

- Steam Whistles can be placed on a Fluid Tank
- If the tank receives sufficient heat...
- ...the Whistle will play a note when activated
- Use a Whistle item on the block to lower its pitch
- Cycle between three different octaves using a Wrench
- Engineer's Goggles can help to find out the current pitch of a Whistle

## sticker : Attaching blocks using the Sticker

- Stickers are ideal for Redstone-controlled block attachment
- Upon receiving a signal, it will toggle its state
- If it is now moved in a contraption, the block will move with it
- Toggled once again, the block is no longer attached

## stock_link : Logistics Networks and the Stock Link

- When placed, Stock Links create a new stock network
- Right-click an existing link before placing it to bind them
- Stock-linked packagers make their inventory available to the network
- Other components on the network can now find and request their items
- On request, items from the inventories will be placed into packages
- Stock Link signals have unlimited range, but packages require transportation
- Full redstone power will stop a link from broadcasting
- Analog power lowers the priority of a link, causing others to act first

## stock_ticker : Ordering items with Stock tickers

- Right-click a Stock link before placement to connect to its network
- Stock-linked packagers make their attached inventory available to the network
- Stock tickers can order items from these inventories
- Seated mobs or blaze burners in front of it act as the Stock Keeper
- Right-click the keeper to start ordering items
- When an order is submitted, the items will be placed into packages
- From there, they can be transported to the request point
- Using attribute or list filters, categories can be added to the item listings
- Right-click the Stock ticker to open the category editor
- Stock tickers can also order blocks required for the schematicannon
- Simply hand the printed clipboard it generated to the Stock keeper

## stock_ticker_address : Addressing a Stock ticker order

- When ordering items, a target address can be set in the request
- → Workshop
- This address will be on all packages created for the request
- Using package filters, this can control where the packages will go
- → Workshop
- Workshop
- → Factory
- → Factory
- Workshop
- Aside from filters, Frogports and Postboxes have package routing abilities
- Inspect them to find out more about their behaviour

## stressometer : Monitoring Kinetic information using the Stressometer

- The Stressometer displays the current Stress Capacity of the attached kinetic network
- When wearing Engineers' Goggles, the player can get more detailed information from the Gauge
- Comparators can emit analog Redstone Signals relative to the Stressometer's measurements

## super_glue : Attaching blocks using Super Glue

- Super Glue groups blocks together into moving contraptions
- Clicking two endpoints creates a new 'glued' area
- To remove a box, punch it with the glue item in hand
- Adjacent blocks sharing an area will pull each other along
- Overlapping glue volumes will move together
- Blocks hanging on others usually do not require glue

## table_cloth : Selling items with Table Cloths

- Table cloths can be used to display items
- With the help of a logistics system, they can also be used to sell items
- Start with the shop's inventory, a Packager and Stock link
- Bind a Stock ticker to the link and place it in the shop
- Employ a mob or blaze burner as the shop keeper
- Fill the shop inventory with items to be sold
- To create a new trade, interact with the shop keeper while holding a table cloth
- Once placed, set a price in the item slot on the side
- Other players can now interact with the shop
- When checking out at the cashier, the bought items will be placed into a package
- From there, they can be transported to the shop front
- The payments will be stored inside the stock ticker block

## threshold_switch : Monitoring with the Threshold Switch

- Threshold Switches monitor the fill level of containers
- When the inventory content exceeds the upper threshold...
- ...the switch will change its redstone output
- The signal stays until the lower threshold is reached
- The redstone output can now be used to control item supply, keeping the buffer filled
- The specific thresholds can be changed in the UI
- A filter can help to only count specific contents toward the total
- Fluid buffers can be monitored in a similar fashion
- ...as well as, curiously, the length of an extended rope pulley

## track_chunks : Traversing unloaded Chunks

- Tracks stay functional outside of loaded chunks
- Trains will travel through inactive sections of the world without issue
- They will still stop at stations or red signals
- However, Drills and other on-board machines will not operate
- Once near a Player, the train will re-appear

## track_observer : Detecting Trains

- Select a Train Track then place the Observer nearby
- The Observer will detect any Trains passing over the marker
- Observers can be filtered to activate for matching cargo

## track_placement : Placing Train Tracks

- A new type of rail designed for Train Contraptions
- To place rows of track in bulk, click on an existing track
- Then place or select a second track
- Tracks can also be placed as turns or slopes
- When connecting, tracks will try to make each turn equally sized
- Holding the sprint key while connecting...
- ...will create the longest fitting bend instead
- Materials in the off-hand will be paved under tracks automatically

## track_portal : Tracks and the Nether

- Tracks placed up against a nether portal...
- ...will attempt to create a paired track on the other side
- Trains on this track are now able to travel across dimensions

## train_assembly : Assembling Trains

- Select a Train Track then place the Station nearby
- Stations are the Waypoints of your Track Network
- To create a new Train, open the UI and switch to Assembly Mode
- During Assembly no scheduled trains will approach this station
- Create new bogeys by using Train Casing on Tracks
- Click the track again to cycle between bogey designs
- Attach blocks with the help of Super Glue
- Assembled Trains will move faster if they can find fuel in assembled chests or barrels
- Fuel stored in Vaults will not be consumed by the train
- Every Train requires Train Controls on board
- An optional second one allows departure from Stations in both directions
- Open the Station UI and confirm the Assembly process
- Trains can be disassembled back into blocks at stations only
- When used on a station, maps will add a labeled marker at the location
- Assembled Trains can be relocated to nearby Tracks using the Wrench

## train_controls : Controlling Trains

- Train Controls are required on every train contraption
- Once assembled, right-click the block to start driving
- Accelerate and steer the Train using movement keybinds
- If desired, the top speed can be fine-tuned using the mouse wheel
- Hold space to approach a nearby Station
- Trains can only be disassembled back into blocks at Stations
- Assembled Whistles can be activated with the sprint key
- Sneak or click again to stop controlling the Train

## train_schedule : Using Train Schedules

- Schedules allow Trains to be controlled by other Drivers
- Right-click with the item in hand to open its Interface
- Once programmed, the Schedule can be handed off to a Train Driver
- Any mob or blaze burner sitting in front of Train Controls is an eligible conductor
- Creatures on a lead can be given their seat more conveniently
- Schedules can be retrieved from Drivers at any moment

## train_signal_placement : Placing Train Signals

- Select a Train Track then place the Signal nearby
- Signals control the flow of Trains not driven by players
- Scheduled Trains will never cross signals in the opposite direction
- ...unless a second signal is added facing the opposite way.
- Nixie tubes can be attached to make a signal's lights more visible

## train_signal_redstone : Signals & Redstone

- Signals can be forced red by a redstone signal
- Conversely, red signals emit a comparator output

## train_signal_signaling : Collision Prevention with Signals

- Train Signals divide a track into segments
- If a Segment is occupied, no other Trains will be allowed entry
- Thus, each Segment will contain only one Train at a time
- A second Signal mode is available via the Wrench
- Segments of a brass signal usually lead into standard signals
- This special Signal can stop trains under a second condition
- It will stop Trains, which, upon entering...
- ...would not be able to leave the Segment immediately
- This helps keeping queued Trains out of a busy Segment

## valve_handle : Precise rotation using Valve Handles

- Valve handles can be used to rotate components by a precise angle
- The angle can be configured on the input panel
- Right-Click to activate one rotation
- Sneak-Right-Click to activate it in the opposite direction
- Mind that Bearings have to be specifically told not to disassemble
- Valve handles can be dyed for aesthetic purposes

## valve_pipe : Controlling Fluid flow using Valves

- Valve pipes help control fluids propagating through pipe networks
- Their shaft input controls whether fluid is currently allowed through
- Given Rotational Force in the opening direction, the valve will open up
- It can be closed again by reversing the input rotation

## water_wheel : Generating Rotational Force using Water Wheels

- Water Wheels draw force from adjacent Water Currents
- Covering additional sides will not improve its kinetic output further
- Use wood planks on the wheel to change its appearance

## weighted_ejector : Using Weighted Ejectors

- Sneak and Right-Click holding an Ejector to select its target location
- The placed ejector will now launch objects to the marked location
- A valid target can be at any height or distance within range
- They cannot however be off to a side
- If no valid Target was selected, it will simply target the block directly in front
- Supply Rotational Force in order to charge it up
- Items placed on the ejector cause it to trigger
- If Inventories are targeted, the ejector will wait until there is space
- Using the value panel, a required Stack Size can be configured
- It is now limited to this stack size, and only activates when its held stack reaches this amount
- Mobs and Players will always trigger an Ejector when stepping on it

## weighted_ejector_redstone : Controlling Weighted Ejectors with Redstone

- When powered by Redstone, Ejectors will not activate
- Observers can detect when Ejectors activate

## weighted_ejector_tunnel : Splitting item stacks using Weighted Ejectors

- Combined with Brass Tunnels, Ejectors can split item stacks by specific amounts
- First, configure the Brass Tunnel to 'Prefer Nearest', in order to prioritize its side output
- The Stack Size set on the Ejector now determines the amount to be split off
- While a new stack of the configured size exits the side output...
- ...the remainder will continue on its path

## windmill_source : Generating Rotational Force using Windmill Bearings

- Windmill Bearings attach to the block in front of them
- Create a movable structure with the help of Super Glue
- If enough Sail-like blocks are included, this can act as a Windmill
- Activated with Right-Click, the Windmill Bearing will start providing Rotational Force
- The Amount of Sail Blocks determine its Rotation Speed
- Use the value panel to configure its rotation direction
- Right-click the Bearing anytime to stop and edit the Structure again

## windmill_structure : Windmill Contraptions

- Any Structure can count as a valid Windmill, as long as it contains at least 8 sail-like Blocks.
