"use strict"
/**
 * Positioning.js
 * MJDawson
 * 
 * 08/10/2025
 */

const PositioningOptions = Object.freeze({
    LEFT: 'left',
    RIGHT: 'right',
    CENTRE: 'centre',
    ABSOLUTE: 'absolute'
});
const WidthScalingOptions = Object.freeze({
    LEFT: 'left',
    RIGHT: 'right',
    CENTRE: 'centre',
    ABSOLUTE: 'absolute'
});
const HeightScalingOptions = Object.freeze({
    TOP: 'top',
    BOTTOM: 'bottom',
    CENTRE: 'centre',
    ABSOLUTE: 'absolute'
});

/**
 * Positioning
 */
class Positioning {
    element;
    settings;
    positioningOption;

    /**
     * @typedef {Object} Settings
     * @property {String} distance - The distance
     * @property {Number} distancePercentage - The distance in percentage from the specified edge. Cannot be set if distance is provided
     */

    /**
     * @param {HTMLElement} element - The element wished to be managed
     * @param {PositioningOptions} positioningOption - How you would like the element positioned
     * @param {?Settings} settings - How the element should behave
     */
    constructor(element, positioningOption, settings = null){
        this.element = element;
        if(settings === null){
            settings = {};
        }
        this.settings = settings;
        this.positioningOption = positioningOption;

        // Setup
        this.flush();

        // Montior re-size
        const observer = new ResizeObserver(() => {
            this.handleContainerRescale();
        });
        observer.observe(element.parentElement);
    }

    handleContainerRescale(){
        this.flush();
    }

    flush(){
        const settings = this.settings;
        const element = this.element;
        const positioningOption = this.positioningOption;

        var distanceSet = false;

        if(!settings.distance || typeof settings.distance !== 'string'){
            settings.distance = '0px';
            distanceSet = true;
        }
        if(!distanceSet && settings.distancePercentage && typeof settings.distancePercentage === 'number'){
            const elementParentWidth = element.parentElement.getBoundingClientRect().width;
            const distanceInPx = settings.distancePercentage/100 * elementParentWidth;
            settings.distance = `${distanceInPx}px`;
        }
        switch(positioningOption){
            case(PositioningOptions.LEFT):{
                element.style.left = `calc(${settings.distance} + ${element.parentElement.getBoundingClientRect().x}px)`;
                break;
            }
            case(PositioningOptions.RIGHT):{
                element.style.left = `calc(${element.parentElement.getBoundingClientRect().width + element.parentElement.getBoundingClientRect().x - element.getBoundingClientRect().width}px - ${settings.distance})`;
                break;
            }
            case(PositioningOptions.CENTRE):{
                element.style.left = `calc(${element.parentElement.getBoundingClientRect().x + 1/2 * element.parentElement.getBoundingClientRect().width - 1/2 * element.getBoundingClientRect().width}px + ${settings.distance})`;
                break;
            }
            case(PositioningOptions.ABSOLUTE):{
                element.style.left = `calc(${settings.distance})`;
                break;
            }
            default:{
                console.error('Unknown aligment option: ' + positioningOption)
            }
        }
    }
}

/**
 * Width Scaling
 */
class WidthScaling {
    element;
    settings;
    scalingOptions;

    /**
     * @typedef {Object} Settings
     * @property {String} scale - The scale size of the element
     * @property {Number} scaleOfFree - The percentage of the free space the element should take up. Cannot be set if scale is provided
     */

    /**
     * @param {HTMLElement} element - The element wished to be managed
     * @param {WidthScalingOptions} scalingOptions - How you would like the element scaled
     * @param {?Settings} settings - How the element should behave
     */
    constructor(element, scalingOptions, settings = null){
        this.element = element;
        if(settings === null){
            settings = {};
        }
        this.settings = settings;
        this.scalingOptions = scalingOptions;

        // Setup
        this.flush();

        // Montior re-size
        const observer = new ResizeObserver(() => {
            this.handleContainerRescale();
        });
        observer.observe(element.parentElement);
    }

    handleContainerRescale(){
        this.flush();
    }

    flush(){
        const settings = this.settings;
        const element = this.element;
        const scalingOptions = this.scalingOptions;

        var scaleSet = false;

        if(!settings.scale || typeof settings.scale !== 'string'){
            settings.scale = '0px';
            scaleSet = true;
        }
        if(!settings.scaleOfFree || typeof settings.scaleOfFree !== 'number'){
            console.log("Set to zero")
            if (!scaleSet){
                settings.scaleOfFree = 0;
            }
        }
        switch(scalingOptions){
            case(WidthScalingOptions.LEFT):{
                if(settings.scaleOfFree !== 0){
                    const freeSpace = element.parentElement.getBoundingClientRect().width;
                    element.style.width = `calc(${settings.scaleOfFree/100} * ${freeSpace}px)`;
                } else{
                    element.style.width = settings.scale;
                }
                break;
            }
            case(WidthScalingOptions.RIGHT):{
                if(settings.scaleOfFree !== 0){
                    const freeSpace = element.parentElement.getBoundingClientRect().width;
                    element.style.width = `calc(${settings.scaleOfFree/100} * ${freeSpace}px)`;
                } else{
                    element.style.width = settings.scale;
                }
                break;
            }
            case(WidthScalingOptions.CENTRE):{
                if(settings.scaleOfFree !== 0){
                    const freeSpace = element.parentElement.getBoundingClientRect().width;
                    element.style.width = `calc(${settings.scaleOfFree/100} * ${freeSpace}px)`;
                } else{
                    console.log('here');
                    element.style.width = settings.scale;
                }
                break;
            }
            case(WidthScalingOptions.ABSOLUTE):{
                if(settings.scaleOfFree !== 0){
                    const freeSpace = element.parentElement.getBoundingClientRect().width;
                    element.style.width = `calc(${settings.scaleOfFree/100} * ${freeSpace}px)`;
                } else{
                    element.style.width = settings.scale;
                }
                break;
            }
            default:{
                console.error('Unknown width option: ' + scalingOptions)
            }
        }
    }
}

function getScrollbarWidth() {
    // Create a temporary div
    const div = document.createElement('div');
    div.style.width = '100px';
    div.style.height = '100px';
    div.style.overflow = 'scroll';
    div.style.position = 'absolute';
    div.style.top = '-9999px';
    document.body.appendChild(div);

    // Measure the scrollbar width
    const scrollbarWidth = div.offsetWidth - div.clientWidth;

    // Remove the div
    document.body.removeChild(div);

    return scrollbarWidth;
};