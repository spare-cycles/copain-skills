# Guide Ponder de Create : scènes de A à P

Create 6.0.10 pour Minecraft 1.21.1, fichiers générés du dépôt Creators-of-Create/Create (tag mc1.21.1-6.0.10), licence MIT. Voir LICENSE-create.txt.
Chaque scène est une leçon animée du jeu ; son nom est souvent celui du bloc, en anglais.

## analog_lever : Controlling signals using the Analog Lever

- Analog Levers make for a compact and precise source of redstone power
- Right-click to increase its analog power output
- Right-click while Sneaking to decrease the power output again

## andesite_tunnel : Using Andesite Tunnels

- Andesite Tunnels can be used to cover up your belts
- Whenever an Andesite Tunnel has connections to the sides...
- ...they will split exactly one item off of any passing stacks
- The remainder will continue on its path

## auto_schedule : Stations & Scheduling

- Schedules can be used to provide drivers with a destination
- Comparators will receive a signal whenever a Train is present
- Mind that a Station can only be approached from the indicated direction
- Stations can also be used to assign new Schedules automatically
- The Schedule placed on a station will automatically copy itself to present trains
- As opposed to manual scheduling, drivers will not take the item with them

## basin : Processing Items in the Basin

- A Basin can hold Items and Fluids for Processing
- After a processing step, basins try to output below to the side of them
- When a valid component is present, the Basin will show an output faucet
- A number of options are applicable here
- Outputs will be caught by the inventory below
- Without output faucet, the Basin will retain items created in its processing
- This can be useful if outputs should be re-used as ingredients
- Desired outputs will then have to be extracted from the basin
- A Filter might be necessary to avoid pulling out un-processed items

## bearing_modes : Movement Modes of the Mechanical Bearing

- When Stopped, the Bearing will place the structure at the nearest grid-aligned Angle
- It can be configured never to revert to solid blocks, or only near the angle it started at

## belt_casing : Encasing Belts

- Brass or Andesite Casing can be used to decorate Mechanical Belts
- A wrench can be used to remove the casing

## belt_connector : Using Mechanical Belts

- Right-Clicking two shafts with a belt item will connect them together
- Accidental selections can be canceled with Right-Click while Sneaking
- Additional Shafts can be added throughout the Belt
- Shafts connected via Belts will rotate with Identical Speed and Direction
- Added shafts can be removed using the wrench
- Mechanical Belts can be dyed for aesthetic purposes

## belt_directions : Valid Orientations for Mechanical Belts

- Belts cannot connect in arbitrary directions
- 1. They can connect horizontally
- 2. They can connect diagonally
- 3. They can connect vertically
- 4. And they can connect vertical shafts horizontally
- These are all possible directions. Belts can span any Length between 2 and 20 blocks

## belt_transport : Using Mechanical Belts for Logistics

- Moving belts will transport Items and other Entities
- Right-Click with an empty hand to take items off a belt

## blaze_burner : Feeding Blaze Burners

- Blaze Burners can provide Heat to Items processed in a Basin
- For this, the Blaze has to be fed with flammable items
- With a Blaze Cake, the Burner can reach an even stronger level of heat
- The feeding process can be automated using Deployers or Mechanical Arms

## brass_funnel : The Brass Funnel

- Andesite Funnels can only ever extract single items.
- Brass Funnels can extract up to a full stack.
- The value panel allows for precise control over the extracted stack size.
- Using items on the filter slot will restrict the funnel to only transfer matching stacks.

## brass_tunnel : Using Brass Tunnels

- Brass Tunnels can be used to cover up your belts
- Brass Tunnels have filter slots on each open side
- Filters on inbound connections simply block non-matching items
- Filters on outbound connections can be used to sort items by type
- Whenever a passing item has multiple valid exits, the distribution mode will decide how to handle it
- Brass Tunnels on parallel belts will form a group
- Incoming Items will now be distributed across all connected exits
- For this, items can also be inserted into the Tunnel block directly

## brass_tunnel_modes : Distribution Modes of the Brass Tunnel

- The distribution behaviour of Brass Tunnels can be configured
- 'Split' will attempt to distribute the stack evenly between available outputs
- If an output is unable to take more items, it will be skipped
- 'Forced Split' will never skip outputs, and instead wait until they are free
- 'Round Robin' keeps stacks whole, and cycles through outputs iteratively
- Once Again, if an output is unable to take more items, it will be skipped
- 'Forced Round Robin' never skips outputs
- 'Prefer Nearest' prioritizes the outputs closest to the items' input location
- 'Randomize' will distribute whole stacks to randomly picked outputs
- 'Synchronize Inputs' is a unique setting for Brass Tunnels
- Items are only allowed past if every tunnel in the group has one waiting
- This ensures that all affected belts supply items at the same rate

## cart_assembler : Moving Structures using Cart Assemblers

- Powered Cart Assemblers mount attached structures to passing Minecarts
- Without a redstone signal, it disassembles passing cart contraptions back into blocks
- Using a Wrench on the Minecart will let you carry the Contraption elsewhere

## cart_assembler_dual : Assembling Carriage Contraptions

- Whenever two Cart Assemblers share an attached structure...
- Powering either of them will create a Carriage Contraption
- The carts will behave like those connected via Minecart Coupling

## cart_assembler_modes : Orientation Settings for Minecart Contraptions

- Cart Contraptions will rotate to face towards their carts' motion
- This Arrow indicates which side of the Structure will be considered the front
- If the Assembler is set to Lock Rotation, the contraptions' orientation will never change

## cart_assembler_rails : Other types of Minecarts and Rails

- Cart Assemblers on Regular Tracks will not affect the passing carts' motion
- When on Powered or Controller Rail, the carts will be held in place until it's Powered
- Other types of Minecarts can be used as the anchor
- Furnace Carts will keep themselves powered, pulling fuel from any attached inventories

## chain_conveyor : Relaying rotational force using Chain Conveyors

- Right-click two conveyors with chains to connect them
- Chain conveyors relay rotational power between each other..
- ..and connect to shafts above or below them
- Right-click holding a wrench to start travelling on the chain
- At a junction, face towards a chain to follow it

## chain_drive : Relaying rotational force with Chain Drives

- Chain Drives relay rotation to each other in a row
- All shafts connected like this will rotate in the same direction
- Any part of the row can be rotated by 90 degrees

## chain_gearshift : Controlling rotational speed with Chain Gearshifts

- Unpowered Chain Gearshifts behave exactly like Chain Drives
- When Powered, the speed transmitted to other Chain Drives in the row is doubled
- Whenever the Powered Gearshift is not at the source, its speed will be halved instead
- In both cases, Chain Drives in the row always run at 2x the speed of the Powered Gearshift
- Using analog signals, the ratio can be adjusted more precisely between 1 and 2
- 12 RPM

## chute : Transporting Items downward via Chutes

- Chutes can transport items vertically from and to inventories
- Using the Wrench, a window can be created
- Using Industrial Iron Blocks, chutes can be encased
- Placing chutes targeting the side faces of another will make it diagonal

## chute_upward : Transporting Items upward via Chutes

- Using Encased Fans at the top or bottom, a Chute can move items upward
- Inspecting chutes with Engineers' Goggles reveals information about the movement direction
- On the 'blocked' end, items will have to be inserted/taken from the sides

## clockwork_bearing : Animating Structures using Clockwork Bearings

- Clockwork Bearings attach to blocks in front of them
- Upon receiving Rotational Force, the structure will be rotated according to the hour of the day
- 3:00
- 4:00
- Right-Click the bearing to start or stop animating the structure
- In front of the Hour Hand, a second structure can be added
- Ensure that the two Structures are not glued to each other
- The Second Structure will now rotate as the Minute Hand

## clutch : Controlling rotational force using a Clutch

- Clutches will relay rotation in a straight line
- When powered by Redstone, it breaks the connection

## cog_speedup : Gearshifting with Cogs

- Large and Small cogs can be connected diagonally
- Shifting from large to small cogs, the conveyed speed will be doubled
- Shifting the opposite way, the conveyed speed will be halved

## cogwheel : Relaying rotational force using Cogwheels

- Cogwheels will relay rotation to other adjacent cogwheels
- Neighbouring shafts connected like this will rotate in opposite directions

## cogwheel_casing : Encasing Cogwheels

- Brass or Andesite Casing can be used to decorate Cogwheels
- Components added after encasing will not connect to the shaft outputs
- The Wrench can be used to toggle connections

## contraption_controls : Using Contraption Controls

- Actors on moving contraptions are always active by default
- Contraption Controls can be used to toggle them on the fly
- They can be attached anywhere on the contraption
- While disassembled, the filter can be changed to target specific types of actors
- If it is redstone-activated during assembly...
- ...targeted actors will be turned off from the start

## creative_fluid_tank : Creative Fluid Tanks

- Creative Fluid Tanks can be used to provide a bottomless supply of fluid
- Right-Click with a fluid containing item to configure it
- Pipe Networks can now endlessly draw the assigned fluid from the tank
- Any Fluids pushed back into a Creative Fluid Tank will be voided

## creative_motor : Generating Rotational Force using Creative Motors

- Creative motors are a compact and configurable source of Rotational Force
- The generated speed can be configured on its input panels

## creative_motor_mojang : Mojang's Enigma



## crushing_wheels : Processing Items with Crushing Wheels

- A pair of Crushing Wheels can grind items very effectively
- Their Rotational Input has to make them spin into each other
- Items thrown or inserted into the top will get processed
- Items can be inserted and picked up through automated means as well

## deployer : Using the Deployer

- Given Rotational Force, a Deployer can imitate player interactions
- It will always interact with the position 2 blocks in front of itself
- Blocks directly in front will not obstruct it
- Deployers can:
- Place Blocks,
- Use Items,
- Activate Blocks,
- Harvest blocks
- and Attack Mobs
- Right-click the front to give it an Item to use
- Items can also be inserted automatically
- Deployers carry a filter slot
- When a filter is set, it activates only while holding a matching item
- Only items matching the filter can now be inserted...
- ...and only non-matching items will be extracted

## deployer_contraption : Using Deployers on Contraptions

- Whenever Deployers are moved as part of an animated Contraption...
- They activate at each visited location, using items from inventories anywhere on the contraption
- The Filter slot can be used to specify which items to pull

## deployer_modes : Modes of the Deployer

- By default, a Deployer imitates a Right-click interaction
- Using a Wrench, it can be set to imitate a Left-click instead

## deployer_processing : Processing Items using Deployers

- With a fitting held item, Deployers can process items provided beneath them
- The Input items can be dropped or placed on a Depot under the Deployer
- When items are provided on a belt...
- The Deployer will hold and process them automatically

## deployer_redstone : Controlling Deployers with Redstone

- When powered by Redstone, Deployers will not activate
- Before stopping, the Deployer will finish any started cycles
- Thus, a negative pulse can be used to trigger exactly one activation cycle

## depot : Using Depots

- Depots can serve as 'stationary' belt elements
- Right-Click to manually place or remove Items from it
- Just like Mechanical Belts, it can provide items to processing
- ...as well as provide Items to Mechanical Arms

## display_board : Using Display Boards

- Display Boards are a scalable alternative to the sign
- They require Rotational Force to operate
- Static text can be applied using written Clipboards
- And dynamic text through the use of Display Links
- Dyes can be applied to individual lines of the board
- Lines can be reset by clicking them with an empty hand

## display_link : Setting up Display Links

- Display Links can be used to visualise dynamic information
- First, right-click the target display...
- ...then attach it to the block to read from
- Open the Interface to select and configure what is sent
- The display will now receive information from the link
- Not every block can act as a source
- Each compatible block provides unique information
- The Display Link can work with several different displays

## display_link_redstone : Redstone Control

- When powered by Redstone, Display Links stop sending updates
- Once unpowered, the Timer is reset and new info is sent immediately
- Signals emitted from the source do not affect the Link

## elevator_pulley : Using the Elevator Pulley

- Elevator Pulleys can move structures vertically between marked locations
- Start by constructing a cabin
- Place a pair of Redstone Contacts facing each other...
- ...and glue one of them to your moving structure
- Contraption Controls can be attached to make floor selection easier
- Ensure that the pulley is supplied with Rotational Power
- Right-Clicking the pulley assembles the elevator
- The stationary contact now turns into an Elevator Contact
- Elevator Contacts represent a 'floor' and can be configured
- Any redstone contact sharing this column will be converted
- Supply a redstone pulse to call the elevator to the contact
- The movement speed depends on the rotation input on the pulley
- Scroll and click on the controls block to choose a floor while on-board
- Right-Clicking the assembled pulley will turn the cabin back into blocks
- Sliding doors attached to the cabin will open and close automatically
- Elevator Contacts emit a signal while the cabin is on their floor
- This can be useful to trigger doors or special effects upon arrival
- Display Links on any of the contacts can show the current floor of the elevator

## elevator_pulley_multi_rope : Synchronised Pulley Movement

- Whenever a pulley assembles a contraption...
- ...other pulleys on the same layer will connect to the structure
- They do not require to be powered, the effect is purely cosmetic

## empty_blaze_burner : Using Empty Blaze Burners

- Right-click a Blaze with the empty burner to capture it
- Alternatively, Blazes can be collected from their Spawners directly
- You now have an ideal heat source for various machines
- For Aesthetic purposes, Empty Blaze Burners can also be lit using Flint and Steel
- The flame can be transformed using a soul-infused item
- However, without a blaze they are not suitable for industrial heating

## encased_fluid_pipe : Encasing Fluid Pipes

- Copper Casing can be used to decorate Fluid Pipes
- Aside from being concealed, Encased Pipes are locked into their connectivity state
- It will no longer react to any neighbouring blocks being added or removed

## factory_gauge_crafting : Automatic Crafting with Factory Gauges

- Factory gauges provide auto-arrangement for crafting table recipes
- Connect the required ingredients as before
- When a valid recipe is detected, a new button appears in the UI
- With auto-arrangement active, the boxes can be unwrapped into crafters directly
- The setup must be 3x3 and the crafters have to be connected via wrench
- Hold Right-click on the gauge to set the target amount
- This crafter can now be used universally, by more gauges with different recipes
- Outputs should be sent back to a linked inventory to close the loop
- Using a Re-packager is recommended to prevent fragmentation of input packages

## factory_gauge_links : Connecting Gauges to other Blocks

- When adding a new connection from the UI...
- ...the gauge also accepts Redstone and Display Links
- Redstone links will be powered when the stock level is at or above the target amount
- In receiver mode, links can stop the gauge from sending requests
- Display links can provide a status overview of connected gauges

## factory_gauge_recipe : Automated Recipes with Factory Gauges

- Whenever gauges are not placed on a packager...
- They will instead monitor stock levels of all linked inventories
- Right-click it with the item that should be monitored
- It will now display the total amount present on the network
- The gauge can replenish stock levels by sending other items to be processed
- First, add the required ingredients as new factory gauges
- From the target's UI, new connections can be made
- For aesthetics, input panels can be wrenched to change the pathing
- In the UI, review the inputs and specify how much of the output gets made per batch
- Specify the address that ingredients should be sent to
- The target amount to maintain can now be set by holding Right-click on the gauge
- Whenever the network has fewer items than the amount...
- ...it will send new ingredients to the specified address
- The outputs then need to return to any of the linked inventories
- Green connections indicate that the target amount has been reached
- The board of gauges can expand to include more recipe steps
- Each gauge maintains the stock level of its item independently

## factory_gauge_restocker : Restocking with Factory Gauges

- Right-click a Stock link before placement to connect to its network
- When placed on a packager, factory gauges can monitor items inside the inventory
- Right-click it with the item that should be monitored
- It will now display the amount present in the inventory
- The gauge can refill this inventory from the logistics network
- Right-click it again to open its configuration UI
- Set an address that should be used for the requested items
- The target amount to maintain can now be set by holding Right-click on the gauge
- Whenever the chest has fewer items than this amount...
- ...the logistics network sends more, with the specified address
- From there, they can be routed to the packager

## fan_direction : Air flow of Encased Fans

- Encased Fans use Rotational Force to create an Air Current
- Strength and Direction of Flow depends on the Rotational Input

## fan_processing : Processing Items using Encased Fans

- When passing through lava, the Air Flow becomes Heated
- Items caught in the area will be smelted
- Food items thrown here would be incinerated
- Instead, a setup for Smoking using Fire should be used for them
- Air Flows passing through water create a Washing Setup
- Some interesting new processing can be done with it
- The Speed of the Fan does NOT affect the processing speed, only its range
- Fan Processing can also be applied to Items on Depots and Belts

## fluid_pipe_flow : Moving Fluids using Copper Pipes

- Fluid Pipes can connect two or more fluid sources and targets
- Using a wrench, a straight pipe segment can be given a window
- Windowed pipes will not connect to any other adjacent pipe segments
- Powered by Mechanical Pumps, the Pipes can transport Fluids
- No fluid is being extracted at first
- Once the flow connects them, the endpoints gradually transfer their contents
- Thus, the Pipe blocks themselves never 'physically' contain any fluid

## fluid_pipe_interaction : Draining and Filling fluid containers

- Endpoints of a pipe network can interact with a variety of blocks
- Any block with fluid storage capabilities can be filled or drained
- Source blocks right in front of an open end can be picked up...
- ...while spilling into empty spaces can create fluid sources
- Pipes can also extract fluids from a handful of other blocks directly

## fluid_tank_sizes : Dimensions of a Fluid tank

- Fluid Tanks can be combined to increase the total capacity
- Their base square can be up to 3 blocks wide...
- ...and grow in height by more than 30 additional layers
- Using a Wrench, a tanks' window can be toggled

## fluid_tank_storage : Storing Fluids in Fluid Tanks

- Fluid Tanks can be used to store large amounts of fluid
- Pipe networks can push and pull fluids from any side
- The contained fluid can be measured by a Comparator
- However, in Survival Mode Fluids cannot be added or taken manually
- You can use Basins, Item Drains and Spouts to drain or fill fluid containing items

## funnel_compat : Funnel compatibility

- Funnels should also interact nicely with a handful of other components.
- Vertical Saws
- Depots
- Item Drains

## funnel_direction : Direction of Transfer

- Placed normally, it pulls items from the inventory.
- Placed while sneaking, it puts items into the inventory.
- Using a wrench, the funnel can be flipped after placement.
- Same rules will apply for most orientations.
- Funnels on belts will extract/insert depending on its movement direction.

## funnel_intro : Using funnels

- Funnels are ideal for transferring items from and to inventories.

## funnel_redstone : Redstone control

- Redstone power will prevent any funnel from acting

## funnel_transfer : Direct transfer

- Funnels cannot ever transfer between closed inventories directly.
- Chutes or Smart chutes might be more suitable for such purposes.
- Same applies for horizontal movement. A mechanical belt should help here.

## gantry_carriage : Using Gantry Carriages

- Gantry Carriages can mount to and slide along a Gantry Shaft.
- Gantry setups can move attached Blocks.

## gantry_cascaded : Cascaded Gantries

- Gantry shafts attach to a carriage without the need of super glue
- Same applies for carriages on moved Gantry Shafts
- Thus, a gantry system can be cascaded to cover multiple axes of movement

## gantry_direction : Gantry Movement Direction

- Gantry Shafts can have opposite orientations
- The movement direction of carriages depend on their shafts' orientation
- ...as well as the rotation direction of the shaft
- Same rules apply for the propagated rotation

## gantry_redstone : Gantry Power Propagation

- Redstone-powered gantry shafts stop moving their carriages
- Instead, its rotational force is relayed to the carriages' output shaft

## gantry_shaft : Using Gantry Shafts

- Gantry Shafts form the basis of a gantry setup. Attached Carriages will move along them.
- Gantry setups can move attached Blocks.

## gearbox : Relaying rotational force using Gearboxes

- Jumping between axes of rotation can get bulky quickly
- A gearbox is the more compact equivalent of this setup
- Shafts around corners rotate in mirrored directions
- Straight connections will be reversed

## gearshift : Controlling rotational force using a Gearshift

- Gearshifts will relay rotation in a straight line
- When powered by Redstone, it reverses the transmission

## hand_crank : Generating Rotational Force using Hand Cranks

- Hand Cranks can be used by players to apply rotational force manually
- Hold Right-Click to rotate it Counter-Clockwise
- Sneak and Hold Right-Click to rotate it Clockwise

## hose_pulley : Source Filling and Draining using Hose Pulleys

- Hose Pulleys can be used to fill or drain large bodies of Fluid
- With the Kinetic Input, the height of the pulleys' hose can be controlled
- The Pulley retracts while the input rotation is inverted
- On the opposite side, pipes can be connected
- Attached pipe networks can either provide fluid to the hose...
- ...or pull from it, draining the pool instead
- Fill and Drain speed of the pulley depends entirely on the fluid networks' throughput

## hose_pulley_infinite : Passively Filling and Draining large bodies of Fluid

- When deploying the Hose Pulley into a large enough ocean...
- It will provide/dispose fluids without affecting the source
- Pipe networks can limitlessly take fluids from/to such pulleys

## hose_pulley_level : Fill and Drain level of Hose Pulleys

- While fully retracted, the Hose Pulley cannot operate
- Draining runs from top to bottom
- The surface level will end up just below where the hose ends
- Filling runs from bottom to top
- The filled pool will not grow beyond the layer above the hose end

## item_drain : Emptying Fluid Containers using Item Drains

- Item Drains can extract fluids from items
- Right-click it to pour fluids from your held item into it
- When items are inserted from the side...
- ...they roll across, emptying out their contained fluid
- Pipe Networks can now pull the fluid from the drains' internal buffer

## item_vault_sizes : Dimensions of an Item Vault

- Item Vaults can be combined to increase the total capacity
- Their base square can be up to 3 blocks wide...
- ...and grow in length up to 3x their diameter

## item_vault_storage : Storing Items in Vaults

- Item Vaults can be used to store large amounts of items
- However, contents cannot be added or taken manually
- Any components for item transfer can both insert...
- ...and take contents from this container

## large_cogwheel : Relaying rotational force using Large Cogwheels

- Large cogwheels can connect to each other at right angles
- It will help relaying conveyed speed to other axes of rotation

## large_water_wheel : Generating Rotational Force using Large Water Wheels

- Large Water Wheels draw force from adjacent Water Currents
- Covering additional sides will not improve its kinetic output further
- These rotate only at half the speed of regular water wheels...
- ...but provide a substantially higher stress capacity
- Use wood planks on the wheel to change its appearance

## linear_chassis_attachment : Attaching blocks using Linear Chassis

- The open faces of a Linear Chassis can be made Sticky
- Click again to make the opposite side sticky
- Sneak and Right-Click with an empty hand to remove the slime
- Stickied faces of the Linear Chassis will attach a line of blocks in front of it
- Using a Wrench, a precise Range can be specified for this chassis
- Holding CTRL adjusts the range of all connected Chassis Blocks
- Attaching blocks to any other side requires the use of Super Glue
- Using these mechanics, structures of any shape can move as a Contraption

## linear_chassis_group : Moving Linear Chassis in groups

- Linear Chassis connect to identical Chassis blocks next to them
- When one is moved by a Contraption, the others are dragged with it
- Chassis of a different type or facing another direction will not attach

## mechanical_arm : Setting up Mechanical Arms

- Mechanical Arms have to be assigned their in- and outputs before they are placed
- Right-Click inventories while holding the Arm to assign them as Targets
- Right-Click again to toggle between Input (Blue) and Output (Yellow)
- Left-Click components to remove their Selection
- Once placed, the Mechanical Arm will target the blocks selected previously
- They can have any amount of in- and outputs within their range
- However, not every type of Inventory can be interacted with directly
- Funnels and Depots can help to Bridge that gap

## mechanical_arm_filtering : Filtering Outputs of the Mechanical Arm

- Inputs
- Outputs
- Sometimes it is desirable to restrict targets of the Arm by matching a filter
- Mechanical Arms by themselves do not provide any options for filtering
- Brass Funnels as Targets do however communicate their own filter to the Arm
- The Arm is smart enough not to pick up items it couldn't distribute

## mechanical_arm_modes : Distribution modes of the Mechanical Arm

- Input
- Outputs
- Whenever an Arm has to choose between multiple valid outputs...
- ...it will act according to its setting
- The value panel will allow you to configure it
- Round Robin mode simply cycles through all outputs that are available
- If an output is unable to take more items, it will be skipped
- Forced Round Robin mode will never skip outputs, and instead wait until they are free
- Prefer First prioritizes the outputs selected earliest when configuring this Arm

## mechanical_arm_redstone : Controlling Mechanical Arms with Redstone

- When powered by Redstone, Mechanical Arms will not activate
- Before stopping, it will finish any started cycles
- Thus, a negative pulse can be used to trigger exactly one activation cycle

## mechanical_bearing : Moving Structures using the Mechanical Bearing

- Mechanical Bearings attach to the block in front of them
- Upon receiving Rotational Force, it will assemble it into a Rotating Contraption

## mechanical_crafter : Setting up Mechanical Crafters

- An array of Mechanical Crafters can be used to automate any Crafting Recipe
- Using a Wrench, the Crafters' paths can be arranged
- For a valid setup, all paths have to converge into one exit at any side
- The outputs will be placed into the inventory at the exit
- Mechanical Crafters require Rotational Force to operate
- Right-Click the front to insert Items manually
- Once every slot of a path contains an Item, the crafting process will begin
- For recipes not fully occupying the crafter setup, the start can be forced using a Redstone Pulse

## mechanical_crafter_connect : Connecting Inventories of Crafters

- Items can be inserted to Crafters automatically
- Using the Wrench at their backs, Mechanical Crafter inputs can be combined
- All connected Crafters can now be accessed by the same input location

## mechanical_crafter_covers : Covering slots of Mechanical Crafters

- Some recipes will require additional Crafters to bridge gaps in the path
- Using Slot Covers, Crafters can be set to act as an Empty Slot in the arrangement
- Shared Inputs created with the Wrench at the back can also reach across covered Crafters

## mechanical_drill : Breaking Blocks with the Mechanical Drill

- When given Rotational Force, a Mechanical Drill will break blocks directly in front of it
- Its mining speed depends on the Rotational Input

## mechanical_drill_contraption : Using Mechanical Drills on Contraptions

- Whenever Drills are moved as part of an animated Contraption...
- ...they will break blocks the contraption runs them into

## mechanical_harvester : Using Mechanical Harvesters on Contraptions

- Whenever Harvesters are moved as part of an animated Contraption...
- They will harvest and reset any mature crops on their way

## mechanical_mixer : Processing Items with the Mechanical Mixer

- With a Mixer and Basin, some Crafting Recipes can be automated
- Available recipes include any Shapeless Crafting Recipe, plus a couple extra ones
- Some of those recipes may require the heat of a Blaze Burner
- The filter slot can be used in case two recipes are conflicting.

## mechanical_piston : Moving Structures using Mechanical Pistons

- Mechanical Pistons can move blocks in front of them
- Speed and direction of movement depend on the Rotational Input
- Sticky Mechanical Pistons can pull the attached blocks back

## mechanical_piston_modes : Movement Modes of the Mechanical Piston

- Whenever Pistons stop moving, the moved structure reverts to blocks
- It can be configured never to revert to solid blocks, or only at the location it started at

## mechanical_plough : Using Mechanical Ploughs on Contraptions

- Whenever Ploughs are moved as part of an animated Contraption...
- ...they will break blocks without a solid collision hitbox
- Additionally, ploughs can create farmland
- ...they can also launch entities without hurting them

## mechanical_press : Processing Items with the Mechanical Press

- The Mechanical Press can process items provided beneath it
- The Input items can be dropped or placed on a Depot under the Press
- When items are provided on a belt...
- The Press will hold and process them automatically

## mechanical_press_compacting : Compacting items with the Mechanical Press

- Pressing items held in a Basin will cause them to be Compacted
- Compacting includes any filled 2x2 or 3x3 Crafting Recipe, plus a couple extra ones
- Some of those recipes may require the heat of a Blaze Burner
- The filter slot can be used in case two recipes are conflicting.

## mechanical_pump_flow : Fluid Transportation using Mechanical Pumps

- Mechanical Pumps govern the flow of their attached pipe networks
- Their arrow indicates the direction of flow
- The network behind is now pulling fluids...
- ...while the network in front is transferring it outward
- The pumps direction is unaffected by the input rotation
- Instead, a Wrench can be used to reverse the direction

## mechanical_pump_speed : Throughput of Mechanical Pumps

- Regardless of speed, Mechanical Pumps affect pipes connected up to 16 blocks away
- Speeding up the input rotation changes the speed of flow propagation...
- ...and the speed at which fluids are transferred
- Pumps can combine their throughputs within shared pipe networks
- Ensure that all of them are facing in the same direction

## mechanical_roller_fill : Filling terrain with the Roller

- While disassembled, rollers can be set to other modes
- The 'fill' modes can help to bridge gaps between pavement and terrain
- On 'straight fill', they will place simple columns down to the surface
- On 'sloped fill', layers placed further down will increase in size
- As opposed to 'clear & pave', neither of these modes will cause the rollers to break existing blocks

## mechanical_roller_pave : Clearing and Paving with the Roller

- Mechanical rollers help to clean up terrain around tracks or paths
- In its default mode, without a material set, it will simply clear blocks like a Drill
- While disassembled, a suitable paving material can be specified
- Materials can be supplied via chests or barrels attached to the structure
- In addition to breaking blocks, it will now replace the layer beneath them
- Note that any block destroyed by a roller has a chance not to yield drops
- Rollers are especially useful on Trains, but can also be used on most other types of moving contraptions

## mechanical_saw_breaker : Cutting Trees with the Mechanical Saw

- When given Rotational Force, a Mechanical Saw will cut trees directly in front of it
- In order to cut the tree fully, the Saw has to break the last block connecting it to the ground

## mechanical_saw_contraption : Using Mechanical Saws on Contraptions

- Whenever Saws are moved as part of an animated Contraption...
- ...they will cut any trees the contraption runs them into

## mechanical_saw_processing : Processing Items on the Mechanical Saw

- Upward facing Mechanical Saws can process a variety of items
- The processed item always moves against the rotational input to the saw
- Saws can work in-line with Mechanical Belts
- When an ingredient has multiple possible outcomes, the filter slot can specify it
- Without filter, the Saw would cycle through all outcomes instead

## millstone : Processing Items in the Millstone

- Millstones process items by grinding them
- They can be powered from the side using cogwheels
- Throw or Insert items at the top
- After some time, the result can be obtained via Right-click
- The outputs can also be extracted by automation

## nixie_tube : Using Nixie Tubes

- When powered by Redstone, Nixie Tubes will display the signal strength
- Using written Clipboards, custom text can be displayed
- Right-Click with Dye to change their display colour

## package_frogport : Transporting packages between Frogports

- Right-click a Chain Conveyor and place the Frogport nearby
- Assign it an address in the inventory UI
- If the address of an inserted package does not match it..
- Albert
- → Peter
- ..the Frogport will place the package on the conveyor
- Packages spin in place if they have no valid destination
- More Frogports can be added anywhere on the chain network
- Peter
- Packages find their path to a matching frog on the chain network
- Peter
- → Peter
- Frogports can directly interface with inventories below them
- This also works with packagers. Items can be packed and shipped directly
- Albert
- Peter
- Addresses packages to 'Peter'
- Right-click Frogports with a clipboard to collect their address
- Clipboards with collected names can help auto-complete address inputs in other UIs

## packager : Creating and unwrapping packages

- Attach packagers to the inventory they should target
- Given redstone power, it will pack items from the inventory into a package
- These can be picked up and transported like any other item
- Packages inserted will be destroyed, unpacking the contents into the inventory
- Full
- Packagers will not accept packages they cannot fully unpack

## packager_address : Routing packages with an address

- Warehouse
- When a sign is placed on a packager..
- → Warehouse
- Created packages will carry the written lines of text as their address
- Package filters route packages based on their address
- → Warehouse
- Factory
- → Factory
- Factory
- For compactness, mechanical saws can unpack straight onto a belt
- Aside from filters, Frogports and Postboxes have package routing abilities
- Inspect them to find out more about their behaviour

## piston_pole : Piston Extension Poles

- Without attached Poles, a Mechanical Piston cannot move
- The Length of pole added at its back determines the Extension Range

## portable_fluid_interface : Contraption Fluid Exchange

- Fluid Tanks on moving contraptions cannot be accessed by any pipes
- This component can interact with fluid tanks without the need to stop the contraption
- Place a second one with a gap of 1 or 2 blocks inbetween
- Whenever they pass by each other, they will engage in a connection
- While engaged, the stationary interface will represent ALL Tanks on the contraption
- Fluid can now be inserted...
- ...or extracted from the contraption
- After no contents have been exchanged for a while, the contraption will continue on its way

## portable_storage_interface : Contraption Storage Exchange

- Moving inventories can be tricky to access with automation.
- This component can interact with storage without the need to stop the contraption.
- Place a second one with a gap of 1 or 2 blocks inbetween
- Whenever they pass by each other, they will engage in a connection
- While engaged, the stationary interface will represent ALL inventories on the contraption
- Items can now be inserted...
- ...or extracted from the contraption
- After no items have been exchanged for a while, the contraption will continue on its way

## portable_storage_interface_redstone : Redstone Control

- Redstone power will prevent the stationary interface from engaging

## postbox : Transporting packages between Postboxes

- Right-click a Train Station and place the Postbox nearby
- Assign it an address in the inventory UI
- If the address of an inserted package does not match it..
- Warehouse
- → Outpost
- ..trains stopping at the station will collect it as cargo
- Conversely, packages matching the address will be dropped off
- Packages that arrived by train can be extracted from the Postbox
- Warehouse
- → Warehouse
- Just like trains, Postboxes maintain their behaviour in unloaded chunks
- Packages can still be delivered from or to their inventory

## powered_latch : Controlling signals using the Powered Latch

- Powered Latches are redstone controllable Levers
- Signals at the back switch it on
- Signals from the side switch it back off
- Powered latches can also be toggled manually

## powered_toggle_latch : Controlling signals using the Powered Toggle Latch

- Powered Toggle Latches are redstone controllable Levers
- Signals at the back will toggle its state
- ...on and back off
- Powered toggle latches can also be toggled manually

## pulse_extender : Controlling signals using Pulse Extenders

- Pulse Extenders can lengthen a signal passing through
- They activate after a short delay...
- ...and cool down for the configured duration
- Using the value panel, the discharge time can be configured
- The configured duration can range up to an hour

## pulse_repeater : Controlling signals using Pulse Repeaters

- Pulse Repeaters emit a short pulse after a delay
- Using the value panel, the charge time can be configured
- Configured delays can range up to an hour

## pulse_timer : Redstone output of the Pulse Timer

- Pulse Timers repeatedly emit short pulses
- Using the value panel, the time interval can be configured
- Powering the input side will pause and reset them
- Right-click the circuit base to invert the output
- This helps trigger mechanisms that activate only without a redstone signal
