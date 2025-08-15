export {Binaryheap}

class Binaryheap{
    constructor(){
        this.heap=[];
    }
    insert(value){
        console.log(value);
        this.heap.push(value);
        this.bubbleup();
    }
    size(){
        return this.heap.length;
    }
    empty(){
        return (this.size()==0);
    }
    
    bubbleup(){
        let ind=this.size()-1;
        while(ind>0){
            let element=this.heap[ind];
            let parind=Math.floor((ind-1)/2);
            let parent=this.heap[parind];
            if(parent[0]>=element){
                break;
            }
            this.heap[ind]=parent;
            this.heap[parind]=element;
            ind =parind;
        }

    }
    extractMax(){
        const mx=this.heap[0];
        const tmp=this.heap.pop();

        if(!this.empty()){
            this.heap[0]=tmp;
            this.sinkDrop(0);
        }
        return mx;
    }
    sinkDrop(ind){
        let left=2*ind+1;
        let right=2*ind+2;
        let largest=ind;
        let length=this.size();
        if(left<length && this.heap[left][0]>this.heap[largest][0]){
            largest=left;
        }
        if(right<length && this.heap[right][0]>this.heap[largest][0]){
            largest=right;
        }
        if(largest!=ind){
            let tmp=this.heap[largest];
            this.heap[largest]=this.heap[ind];
            this.heap[ind]=tmp;
            this.sinkDrop(largest);
        }
    }

}
// let maxheap=new Binaryheap();
// maxheap.insert([4,1]);
// maxheap.insert([5,1]);
// maxheap.insert([6,1]);
// maxheap.insert([7,1]);
// while(!maxheap.empty()){
//     let mx=maxheap.extractMax();
//     console.log(mx);
// }