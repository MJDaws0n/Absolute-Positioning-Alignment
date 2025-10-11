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
    CENTRE: 'centre'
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
     */

    /**
     * @param {HTMLElement} element - The element wished to be managed
     * @param {PositioningOptions} positioningOption - How you would like the element positioned
     * @param {?Settings} settings - How the element should behave
     */
    constructor(element, positioningOption, settings = null){
        this.element = element;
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
        
        if(!settings.distance || typeof settings.distance !== 'string'){
            settings.distance = '0px';
        }
        switch(positioningOption){
            case('left'):{
                element.style.left = `calc(${settings.distance} + ${element.parentElement.getBoundingClientRect().x}px)`;
                break;
            }
            case('right'):{
                element.style.left = `calc(${element.parentElement.getBoundingClientRect().width + element.parentElement.getBoundingClientRect().x - element.getBoundingClientRect().width}px - ${settings.distance})`;
                break;
            }
            case('centre'):{
                element.style.left = `calc(${element.parentElement.getBoundingClientRect().x + 1/2 * element.parentElement.getBoundingClientRect().width - 1/2 * element.getBoundingClientRect().width}px + ${settings.distance})`;
                break;
            }
            default:{
                console.error('Unknown aligment option: ' + positioningOption)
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