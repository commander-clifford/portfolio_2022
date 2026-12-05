import { gsap } from 'gsap';
import { addTransitionEndListener, enter, exit } from './index';

// Advance real GSAP timelines directly so interrupted navigation is deterministic
// and still exercises GSAP's style capture and context.revert behavior.
const routeTimeline = node => {
  const timelines = gsap.globalTimeline.getChildren(false, false, true)
    .filter(timeline => timeline.getTweensOf(node).length > 0);
  expect(timelines.length).toBeGreaterThan(0);
  return timelines[timelines.length - 1];
};

let node;

beforeEach(() => {
  node = document.createElement('article');
  node.setAttribute('data-transition-ready', 'true');
  node.setAttribute('style', 'padding: 12px;');
  document.body.appendChild(node);
  gsap.ticker.sleep();
});

afterEach(() => {
  gsap.globalTimeline.clear();
  gsap.ticker.sleep();
  document.body.innerHTML = '';
});

test('returning before exit completes restores the original route styles', () => {
  const originalStyle = node.getAttribute('style');
  enter(node);
  routeTimeline(node).progress(1);
  expect(node.getAttribute('style')).toBe(originalStyle);

  const outgoingDone = jest.fn();
  exit(node);
  addTransitionEndListener(node, outgoingDone);
  routeTimeline(node).progress(0.45);
  expect(node.style.position).toBe('fixed');

  // A -> B -> Back: TransitionGroup reuses A while A is still exiting.
  const incomingDone = jest.fn();
  enter(node, 'backward');
  addTransitionEndListener(node, incomingDone);
  routeTimeline(node).progress(1);

  expect(node.getAttribute('style')).toBe(originalStyle);
  expect(node.style.position).toBe('');
  expect(incomingDone).toHaveBeenCalledTimes(1);
  expect(outgoingDone).not.toHaveBeenCalled();
});

test('repeated interrupted exit and enter cycles do not accumulate inline styles', () => {
  const originalStyle = node.getAttribute('style');
  enter(node);
  routeTimeline(node).progress(0.4);

  for (let i = 0; i < 3; i += 1) {
    exit(node);
    routeTimeline(node).progress(0.35);
    enter(node, 'backward');
    routeTimeline(node).progress(i === 2 ? 1 : 0.5);
  }

  expect(node.getAttribute('style')).toBe(originalStyle);
});

test('exiting a route cancels its pending data-ready observer', async () => {
  node.setAttribute('data-transition-ready', 'false');
  enter(node);
  const outgoingDone = jest.fn();
  exit(node);
  addTransitionEndListener(node, outgoingDone);
  routeTimeline(node).progress(1);
  const exitedStyle = node.getAttribute('style');

  node.setAttribute('data-transition-ready', 'true');
  await Promise.resolve();

  expect(outgoingDone).toHaveBeenCalledTimes(1);
  expect(node.getAttribute('style')).toBe(exitedStyle);
});

test('reduced motion skips route transitions and leaves the route visible',()=>{
 const old=window.matchMedia;
 window.matchMedia=jest.fn(()=>({matches:true}));
 const style=node.getAttribute('style');
 try{
   enter(node,'forward',true);exit(node,'forward');
   expect(node.getAttribute('style')).toBe(style);
   const done=jest.fn();addTransitionEndListener(node,done);expect(done).toHaveBeenCalledTimes(1);
 }finally{window.matchMedia=old}
});
